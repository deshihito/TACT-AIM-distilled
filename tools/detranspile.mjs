#!/usr/bin/env node
// TS -> sb3 逆変換 (TACT-AIM-distilled 最終フェーズ)
// docs/ROUND-TRIP.md の設計に基づく。
//   --check : 生成 TS をブロック木へ戻し、原作 project.json と構造比較する (Stage A)
// 使い方: node tools/detranspile.mjs --check [--target <名前>] [--verbose]
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// ---------- 最小 zip リーダ (project.json 取り出し用) ----------
function readZipEntry(zipPath, entryName) {
  const buf = fs.readFileSync(zipPath);
  // End of central directory
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('zip: EOCD not found');
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) throw new Error('zip: bad central dir');
    const method = buf.readUInt16LE(off + 10);
    const csize = buf.readUInt32LE(off + 20);
    const nlen = buf.readUInt16LE(off + 28);
    const elen = buf.readUInt16LE(off + 30);
    const clen = buf.readUInt16LE(off + 32);
    const lhofs = buf.readUInt32LE(off + 42);
    const name = buf.toString('utf8', off + 46, off + 46 + nlen);
    if (name === entryName) {
      const lnlen = buf.readUInt16LE(lhofs + 26);
      const lelen = buf.readUInt16LE(lhofs + 28);
      const data = buf.subarray(lhofs + 30 + lnlen + lelen, lhofs + 30 + lnlen + lelen + csize);
      if (method === 0) return Buffer.from(data);
      if (method === 8) return zlib.inflateRawSync(data);
      throw new Error('zip: unsupported method ' + method);
    }
    off += 46 + nlen + elen + clen;
  }
  throw new Error('zip: entry not found: ' + entryName);
}

// ---------- 正規形 (canonical) ----------
// 式: {e:'num'|'str'|'color', v} | {e:'var'|'listref'|'broadcast', name, id}
//     | {e:'block', op, fields:{}, inputs:{}} | {e:'soundmenu', v}
// 文: {s:'block', op, fields:{}, inputs:{}, body:[], body2:[]}
//     | {s:'monitor'}
const MENU_OPCODES = new Set([
  'pen_menu_colorParam', 'looks_costume', 'sound_sounds_menu',
  'sensing_keyoptions', 'sensing_distancetomenu', 'motion_pointtowards_menu',
  'sensing_of_object_menu', 'event_broadcast_menu', 'looks_backdrops',
  'motion_glideto_menu',
]);

function canonNum(v) {
  const n = Number(v);
  return Number.isNaN(n) ? String(v) : String(n);
}

// ---------- 原作 project.json 側の正規形抽出 ----------
class OrigTarget {
  constructor(pj, target, blockmapTarget, globals) {
    this.pj = pj;
    this.t = target;
    this.blocks = target.blocks || {};
    this.bm = blockmapTarget; // may be null (stage)
    this.globals = globals;
    // stage 変数 (sensing_of の正規化用): 名前 -> {id}
    this.stageVars = new Map();
    const stage = pj.targets.find(x => x.isStage);
    for (const [vid, v] of Object.entries(stage.variables || {})) {
      this.stageVars.set(v[0], vid);
    }
  }

  literalCanon(lit) {
    const kind = lit[0];
    const val = lit[1];
    if ([4, 5, 6, 7, 8].includes(kind)) {
      // "last" / "random" 等の特殊インデックスは数値種別で格納されるが、
      // 順変換では文字列リテラルになるため str として正規化する
      return Number.isNaN(Number(val)) ? { e: 'str', v: String(val) } : { e: 'num', v: canonNum(val) };
    }
    if (kind === 9) return { e: 'color', v: String(val) };
    if (kind === 10) return { e: 'str', v: String(val) };
    if (kind === 11) return { e: 'broadcast', name: String(val), id: lit[2] ?? null };
    if (kind === 12) return { e: 'var', name: String(val), id: lit[2] ?? null };
    if (kind === 13) return { e: 'listref', name: String(val), id: lit[2] ?? null };
    return { e: 'str', v: String(val) };
  }

  inputCanon(inp) {
    if (!Array.isArray(inp) || inp.length < 2) return null;
    const primary = inp[1];
    if (typeof primary === 'string') return this.exprCanon(primary);
    if (Array.isArray(primary)) return this.literalCanon(primary);
    if (inp.length > 2) {
      const shadow = inp[2];
      if (typeof shadow === 'string') return this.exprCanon(shadow);
      if (Array.isArray(shadow)) return this.literalCanon(shadow);
    }
    return null;
  }

  fieldsCanon(b) {
    const out = {};
    for (const [k, v] of Object.entries(b.fields || {})) {
      out[k] = Array.isArray(v) ? (v.length > 1 && v[1] != null ? [v[0], v[1]] : v[0]) : v;
    }
    if (b.mutation && b.mutation.proccode) out.__proccode = b.mutation.proccode;
    return out;
  }

  exprCanon(bid) {
    const b = this.blocks[bid];
    if (!b || typeof b !== 'object') return { e: 'num', v: '0' };
    const op = b.opcode;
    if (op === 'sound_sounds_menu') return { e: 'soundmenu', v: String((b.fields || {}).SOUND_MENU?.[0] ?? '') };
    if (MENU_OPCODES.has(op)) {
      const f = Object.values(b.fields || {})[0];
      return { e: 'str', v: String(f ? f[0] : '') };
    }
    if (op === 'sensing_of') {
      const obj = this.inputCanon((b.inputs || {}).OBJECT);
      const prop = String((b.fields || {}).PROPERTY?.[0] ?? '');
      if (obj && obj.e === 'str' && obj.v === '_stage_' && this.stageVars.has(prop)) {
        return { e: 'var', name: prop, id: this.stageVars.get(prop) };
      }
    }
    if (this.inScript && (op === 'argument_reporter_boolean' || op === 'argument_reporter_string_number')) {
      return { e: 'block', op: '__orphan_arg', fields: { VALUE: String((b.fields || {}).VALUE?.[0] ?? '') }, inputs: {} };
    }
    const inputs = {};
    for (const [k, inp] of Object.entries(b.inputs || {})) {
      const c = this.inputCanon(inp);
      if (c !== null) inputs[k] = c;
    }
    return { e: 'block', op, fields: this.fieldsCanon(b), inputs };
  }

  stmtChainCanon(firstId) {
    const out = [];
    let bid = firstId;
    const seen = new Set();
    while (bid && !seen.has(bid)) {
      seen.add(bid);
      const b = this.blocks[bid];
      if (!b || typeof b !== 'object') break;
      out.push(this.stmtCanon(b));
      bid = b.next;
    }
    return out;
  }

  substackCanon(b, name) {
    const inp = (b.inputs || {})[name];
    if (!inp || typeof inp[1] !== 'string') return [];
    return this.stmtChainCanon(inp[1]);
  }

  stmtCanon(b) {
    const op = b.opcode;
    if (['data_showvariable', 'data_hidevariable', 'data_showlist', 'data_hidelist'].includes(op)) {
      return { s: 'monitor' };
    }
    const inputs = {};
    for (const [k, inp] of Object.entries(b.inputs || {})) {
      if (k === 'SUBSTACK' || k === 'SUBSTACK2') continue;
      const c = this.inputCanon(inp);
      if (c !== null) inputs[k] = c;
    }
    return {
      s: 'block', op, fields: this.fieldsCanon(b), inputs,
      body: this.substackCanon(b, 'SUBSTACK'),
      body2: this.substackCanon(b, 'SUBSTACK2'),
    };
  }

  methodCanon(m) {
    this.inScript = m.kind === 'script';
    if (m.kind === 'script') {
      const hat = this.blocks[m.hatBlock];
      return this.stmtChainCanon(hat ? hat.next : null);
    }
    const def = this.blocks[m.definitionBlock];
    return this.stmtChainCanon(def ? def.next : null);
  }
}

// ---------- 生成 TS 側の正規形抽出 ----------
class TsTarget {
  constructor(sf, bmTarget, ctx) {
    this.sf = sf;
    this.bm = bmTarget;
    this.ctx = ctx; // {globalVars, globalLists, broadcastsByName}
    this.varsByIdent = new Map(bmTarget.variables.map(v => [v.ident, v]));
    this.listsByIdent = new Map(bmTarget.lists.map(l => [l.ident, l]));
    this.methodsByName = new Map(bmTarget.methods.map(m => [m.method, m]));
    this.soundNameByAsset = new Map(bmTarget.sounds.map(s => [s.assetFile, s.name]));
    this.argsByIdent = new Map(); // 手順内でのみ有効
    this.errors = [];
    // コメント (モニター切替 / stop:) の位置収集
    this.comments = [];
    const text = sf.text;
    const re = /\/\*\s*(モニター表示の切替のみ[^*]*|stop:\s*[^*]*?)\s*\*\//g;
    let m;
    while ((m = re.exec(text)) !== null) {
      this.comments.push({ pos: m.index, body: m[1] });
    }
    this.comments.sort((a, b) => a.pos - b.pos);
    this.commentIdx = 0;
  }

  err(msg) { this.errors.push(msg); return { e: '__error', v: msg }; }

  // 式 ------------------------------------------------------------
  expr(node) {
    if (!node) return this.err('null expr');
    switch (node.kind) {
      case ts.SyntaxKind.NumericLiteral:
        return { e: 'num', v: canonNum(node.text) };
      case ts.SyntaxKind.StringLiteral:
      case ts.SyntaxKind.NoSubstitutionTemplateLiteral:
        return { e: 'str', v: node.text };
      case ts.SyntaxKind.ParenthesizedExpression:
        return this.expr(node.expression);
      case ts.SyntaxKind.PrefixUnaryExpression: {
        if (node.operator === ts.SyntaxKind.MinusToken && node.operand.kind === ts.SyntaxKind.NumericLiteral) {
          return { e: 'num', v: canonNum('-' + node.operand.text) };
        }
        if (node.operator === ts.SyntaxKind.ExclamationToken) {
          return { e: 'block', op: 'operator_not', fields: {}, inputs: { OPERAND: this.expr(node.operand) } };
        }
        return this.err('prefixunary ' + ts.SyntaxKind[node.operator]);
      }
      case ts.SyntaxKind.TrueKeyword: return { e: 'bool', v: true };
      case ts.SyntaxKind.FalseKeyword: return { e: 'bool', v: false };
      case ts.SyntaxKind.Identifier: {
        const arg = this.argsByIdent.get(node.text);
        if (arg) {
          return { e: 'block', op: arg.reporterOp, fields: { VALUE: arg.name }, inputs: {} };
        }
        return this.err('unknown identifier ' + node.text);
      }
      case ts.SyntaxKind.PropertyAccessExpression:
        return this.propExpr(node);
      case ts.SyntaxKind.CallExpression:
        return this.callExpr(node);
      case ts.SyntaxKind.BinaryExpression:
        return this.binExpr(node);
      default:
        return this.err('expr kind ' + ts.SyntaxKind[node.kind]);
    }
  }

  // this.x / G.x / this.rt.mouse.x / L.length など
  propExpr(node) {
    const name = node.name.text;
    const obj = node.expression;
    // S(x).length -> operator_length
    if (ts.isCallExpression(obj) && ts.isIdentifier(obj.expression) && obj.expression.text === 'S' && name === 'length') {
      return { e: 'block', op: 'operator_length', fields: {}, inputs: { STRING: this.expr(obj.arguments[0]) } };
    }
    if (ts.isThis(obj)) {
      if (name === 'x') return { e: 'block', op: 'motion_xposition', fields: {}, inputs: {} };
      if (name === 'y') return { e: 'block', op: 'motion_yposition', fields: {}, inputs: {} };
      if (name === 'direction') return { e: 'block', op: 'motion_direction', fields: {}, inputs: {} };
      const v = this.varsByIdent.get(name);
      if (v) return { e: 'var', name: v.name, id: v.id };
      const l = this.listsByIdent.get(name);
      if (l) return { e: 'listref', name: l.name, id: l.id };
      return this.err('this.' + name);
    }
    if (ts.isIdentifier(obj) && obj.text === 'G') {
      const v = this.ctx.globalVars.get(name);
      if (v) return { e: 'var', name: v.name, id: v.id };
      const l = this.ctx.globalLists.get(name);
      if (l) return { e: 'listref', name: l.name, id: l.id };
      return this.err('G.' + name);
    }
    // this.rt.mouse.x / .y / .down, this.rt.language
    if (ts.isPropertyAccessExpression(obj) && ts.isThis(obj.expression) && obj.name.text === 'rt') {
      if (name === 'language') return { e: 'block', op: 'translate_getViewerLanguage', fields: {}, inputs: {} };
      if (name === 'answer') return { e: 'block', op: 'sensing_answer', fields: {}, inputs: {} };
      if (name === 'username') return { e: 'block', op: 'sensing_username', fields: {}, inputs: {} };
    }
    if (ts.isPropertyAccessExpression(obj) && obj.name.text === 'mouse' &&
        ts.isPropertyAccessExpression(obj.expression) && ts.isThis(obj.expression.expression) && obj.expression.name.text === 'rt') {
      if (name === 'x') return { e: 'block', op: 'sensing_mousex', fields: {}, inputs: {} };
      if (name === 'y') return { e: 'block', op: 'sensing_mousey', fields: {}, inputs: {} };
      if (name === 'down') return { e: 'block', op: 'sensing_mousedown', fields: {}, inputs: {} };
    }
    // <list>.length
    const lr = this.listRefOf(obj);
    if (lr && name === 'length') {
      return { e: 'block', op: 'data_lengthoflist', fields: { LIST: [lr.name, lr.id] }, inputs: {} };
    }
    return this.err('prop ' + node.getText(this.sf).slice(0, 60));
  }

  // ノードがリスト参照 (this.L / G.L) なら {name, id} を返す
  listRefOf(node) {
    if (!ts.isPropertyAccessExpression(node)) return null;
    const name = node.name.text;
    if (ts.isThis(node.expression)) return this.listsByIdent.get(name) || null;
    if (ts.isIdentifier(node.expression) && node.expression.text === 'G') return this.ctx.globalLists.get(name) || null;
    return null;
  }

  varRefOf(node) {
    if (!ts.isPropertyAccessExpression(node)) return null;
    const name = node.name.text;
    if (ts.isThis(node.expression)) {
      const v = this.varsByIdent.get(name);
      return v ? { e: 'var', name: v.name, id: v.id } : null;
    }
    if (ts.isIdentifier(node.expression) && node.expression.text === 'G') {
      const v = this.ctx.globalVars.get(name);
      return v ? { e: 'var', name: v.name, id: v.id } : null;
    }
    return null;
  }

  isWrapperCall(node, w) {
    return !!node && ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === w;
  }

  callExpr(node) {
    const callee = node.expression;
    if (ts.isIdentifier(callee)) {
      const w = callee.text;
      if (w === '__orphanArg') {
        const a = node.arguments[0];
        return { e: 'block', op: '__orphan_arg', fields: { VALUE: ts.isStringLiteral(a) ? a.text : '?' }, inputs: {} };
      }
      if (w === 'N' || w === 'S' || w === 'B') return this.expr(node.arguments[0]);
      if (w === 'equals') return { e: 'block', op: 'operator_equals', fields: {}, inputs: { OPERAND1: this.expr(node.arguments[0]), OPERAND2: this.expr(node.arguments[1]) } };
      if (w === 'mod') return { e: 'block', op: 'operator_mod', fields: {}, inputs: { NUM1: this.expr(node.arguments[0]), NUM2: this.expr(node.arguments[1]) } };
      if (w === 'random') return { e: 'block', op: 'operator_random', fields: {}, inputs: { FROM: this.expr(node.arguments[0]), TO: this.expr(node.arguments[1]) } };
      if (w === 'mathop') {
        const opArg = node.arguments[0];
        const op = ts.isStringLiteral(opArg) ? opArg.text : '?';
        return { e: 'block', op: 'operator_mathop', fields: { OPERATOR: op }, inputs: { NUM: this.expr(node.arguments[1]) } };
      }
      // 入力の挿入順は順変換の評価順 (LETTER -> STRING) に合わせる (Stage B の ID 対応用)
      if (w === 'letterOf') return { e: 'block', op: 'operator_letter_of', fields: {}, inputs: { LETTER: this.expr(node.arguments[1]), STRING: this.expr(node.arguments[0]) } };
      return this.err('call ' + w);
    }
    if (ts.isPropertyAccessExpression(callee)) {
      const name = callee.name.text;
      const obj = callee.expression;
      // Math.round(N(x))
      if (ts.isIdentifier(obj) && obj.text === 'Math' && name === 'round') {
        return { e: 'block', op: 'operator_round', fields: {}, inputs: { NUM: this.expr(node.arguments[0]) } };
      }
      // S(a).toLowerCase().includes(S(b)...) -- contains
      if (name === 'includes') {
        const inner = this.expr(obj); // toLowerCase() は callExpr で目印 (partial) になる
        let argNode = node.arguments[0];
        // 引数側の S(x).toLowerCase() は中身を取り出す
        if (ts.isCallExpression(argNode) && ts.isPropertyAccessExpression(argNode.expression) &&
            argNode.expression.name.text === 'toLowerCase') {
          argNode = argNode.expression.expression;
        }
        const arg = this.expr(argNode);
        if (inner && inner.e === 'block' && inner.op === 'operator_contains_partial') {
          return { e: 'block', op: 'operator_contains', fields: {}, inputs: { STRING1: inner.inputs.STRING1, STRING2: arg } };
        }
        return this.err('includes without toLowerCase pattern');
      }
      if (name === 'toLowerCase') {
        // S(x).toLowerCase() 単体は x の文字列化。contains の左辺として使う場合は目印を残す
        if (this.isWrapperCall(obj, 'S')) {
          return { e: 'block', op: 'operator_contains_partial', fields: {}, inputs: { STRING1: this.expr(obj.arguments[0]) } };
        }
        return this.expr(obj);
      }
      // リストメソッド
      const lr = this.listRefOf(obj);
      if (lr) {
        const F = { LIST: [lr.name, lr.id] };
        if (name === 'item') return { e: 'block', op: 'data_itemoflist', fields: F, inputs: { INDEX: this.expr(node.arguments[0]) } };
        if (name === 'itemNum') return { e: 'block', op: 'data_itemnumoflist', fields: F, inputs: { ITEM: this.expr(node.arguments[0]) } };
        if (name === 'contains') return { e: 'block', op: 'data_listcontainsitem', fields: F, inputs: { ITEM: this.expr(node.arguments[0]) } };
      }
      // this.rt.*
      if (ts.isPropertyAccessExpression(obj) && ts.isThis(obj.expression) && obj.name.text === 'rt') {
        if (name === 'timer') return { e: 'block', op: 'sensing_timer', fields: {}, inputs: {} };
        if (name === 'daysSince2000') return { e: 'block', op: 'sensing_dayssince2000', fields: {}, inputs: {} };
        if (name === 'current') {
          const a = node.arguments[0];
          return { e: 'block', op: 'sensing_current', fields: { CURRENTMENU: ts.isStringLiteral(a) ? a.text : '?' }, inputs: {} };
        }
        if (name === 'keyIsPressed') return { e: 'block', op: 'sensing_keypressed', fields: {}, inputs: { KEY_OPTION: this.expr(node.arguments[0]) } };
        if (name === 'cloudGet') {
          // 到達しない想定 (G.cloudGet で処理)
        }
      }
      if (ts.isThis(obj)) {
        if (name === 'distanceToMouse') return { e: 'block', op: 'sensing_distanceto', fields: {}, inputs: { DISTANCETOMENU: { e: 'str', v: '_mouse_' } } };
        if (name === 'costumeNumberName') {
          const a = node.arguments[0];
          return { e: 'block', op: 'looks_costumenumbername', fields: { NUMBER_NAME: ts.isStringLiteral(a) ? a.text : '?' }, inputs: {} };
        }
      }
      // G.cloudGet("名前")
      if (ts.isIdentifier(obj) && obj.text === 'G' && name === 'cloudGet') {
        const a = node.arguments[0];
        const nm = ts.isStringLiteral(a) ? a.text : '?';
        const v = this.ctx.cloudVarsByName.get(nm);
        return { e: 'var', name: nm, id: v ? v.id : null };
      }
      return this.err('call .' + name + ' on ' + obj.getText(this.sf).slice(0, 40));
    }
    return this.err('callExpr kind ' + ts.SyntaxKind[callee.kind]);
  }

  binExpr(node) {
    const op = node.operatorToken.kind;
    const L = node.left, R = node.right;
    // (compare(a, b) < 0) / (> 0)
    if ((op === ts.SyntaxKind.LessThanToken || op === ts.SyntaxKind.GreaterThanToken) &&
        this.isWrapperCall(L, 'compare')) {
      return {
        e: 'block', op: op === ts.SyntaxKind.LessThanToken ? 'operator_lt' : 'operator_gt',
        fields: {}, inputs: { OPERAND1: this.expr(L.arguments[0]), OPERAND2: this.expr(L.arguments[1]) },
      };
    }
    // spriteNamed パターン: (this.rt.spriteNamed("X")?.prop ?? 0)
    if (op === ts.SyntaxKind.QuestionQuestionToken) {
      return this.sensingOf(L);
    }
    const arith = {
      [ts.SyntaxKind.PlusToken]: 'operator_add',
      [ts.SyntaxKind.MinusToken]: 'operator_subtract',
      [ts.SyntaxKind.AsteriskToken]: 'operator_multiply',
      [ts.SyntaxKind.SlashToken]: 'operator_divide',
    };
    if (arith[op]) {
      if (this.isWrapperCall(L, 'S') || this.isWrapperCall(R, 'S')) {
        return { e: 'block', op: 'operator_join', fields: {}, inputs: { STRING1: this.expr(L), STRING2: this.expr(R) } };
      }
      const names = { operator_add: ['NUM1', 'NUM2'], operator_subtract: ['NUM1', 'NUM2'], operator_multiply: ['NUM1', 'NUM2'], operator_divide: ['NUM1', 'NUM2'] };
      const [a, b] = names[arith[op]];
      return { e: 'block', op: arith[op], fields: {}, inputs: { [a]: this.expr(L), [b]: this.expr(R) } };
    }
    if (op === ts.SyntaxKind.AmpersandAmpersandToken) {
      return { e: 'block', op: 'operator_and', fields: {}, inputs: { OPERAND1: this.expr(L), OPERAND2: this.expr(R) } };
    }
    if (op === ts.SyntaxKind.BarBarToken) {
      return { e: 'block', op: 'operator_or', fields: {}, inputs: { OPERAND1: this.expr(L), OPERAND2: this.expr(R) } };
    }
    return this.err('binop ' + ts.SyntaxKind[op]);
  }

  sensingOf(left) {
    // left: this.rt.spriteNamed("名前")?.<prop> または ?.costumeNumberName("..") / ?.varByName("..")
    let targetName = null;
    let prop = null;
    const unwrap = (n) => {
      if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression)) {
        const callee = n.expression;
        if (callee.name.text === 'costumeNumberName') {
          prop = ts.isStringLiteral(n.arguments[0]) && n.arguments[0].text === 'number' ? 'costume number' : 'costume name';
          return callee.expression;
        }
        if (callee.name.text === 'varByName') {
          prop = ts.isStringLiteral(n.arguments[0]) ? n.arguments[0].text : '?';
          return callee.expression;
        }
      }
      if (ts.isPropertyAccessExpression(n)) {
        const builtin = { x: 'x position', y: 'y position', direction: 'direction', size: 'size' };
        prop = builtin[n.name.text] || n.name.text;
        return n.expression;
      }
      return n;
    };
    const base = unwrap(left);
    if (ts.isCallExpression(base) && ts.isPropertyAccessExpression(base.expression) &&
        base.expression.name.text === 'spriteNamed' && ts.isStringLiteral(base.arguments[0])) {
      targetName = base.arguments[0].text;
    }
    if (targetName === null || prop === null) return this.err('sensing_of pattern');
    return {
      e: 'block', op: 'sensing_of', fields: { PROPERTY: prop },
      inputs: { OBJECT: { e: 'str', v: targetName } },
    };
  }

  // 文 --------------------------------------------------------------
  // コメント由来の疑似文を、位置が stmtPos 未満のものを消費して返す
  drainComments(stmtPos) {
    const out = [];
    while (this.commentIdx < this.comments.length && this.comments[this.commentIdx].pos < stmtPos) {
      const c = this.comments[this.commentIdx++];
      if (c.body.startsWith('モニター表示の切替のみ')) out.push({ s: 'monitor' });
      else if (c.body.startsWith('stop:')) {
        out.push({
          s: 'block', op: 'control_stop',
          fields: { STOP_OPTION: c.body.slice(5).trim() }, inputs: {}, body: [], body2: [],
        });
      }
    }
    return out;
  }

  stmtList(blockNode) {
    const out = [];
    const stmts = blockNode.statements;
    for (let i = 0; i < stmts.length; i++) {
      const st = stmts[i];
      out.push(...this.drainComments(st.getStart(this.sf)));
      // const _cntN + for の組 (control_repeat)
      if (ts.isVariableStatement(st) && i + 1 < stmts.length && ts.isForStatement(stmts[i + 1])) {
        const rep = this.repeatPair(st, stmts[i + 1]);
        if (rep) { out.push(rep); i++; continue; }
      }
      const converted = this.stmt(st);
      if (converted === 'SKIP') continue;
      if (Array.isArray(converted)) out.push(...converted);
      else if (converted) out.push(converted);
    }
    out.push(...this.drainComments(blockNode.end));
    // stopAll + return の融合
    const fused = [];
    for (let i = 0; i < out.length; i++) {
      if (out[i].s === '__stopall' && i + 1 < out.length && out[i + 1].s === '__return') {
        fused.push({ s: 'block', op: 'control_stop', fields: { STOP_OPTION: 'all' }, inputs: {}, body: [], body2: [] });
        i++;
      } else if (out[i].s === '__return') {
        fused.push({ s: 'block', op: 'control_stop', fields: { STOP_OPTION: 'this script' }, inputs: {}, body: [], body2: [] });
      } else if (out[i].s === '__stopall') {
        fused.push({ s: 'block', op: 'control_stop', fields: { STOP_OPTION: 'all' }, inputs: {}, body: [], body2: [] });
      } else {
        fused.push(out[i]);
      }
    }
    return fused;
  }

  // ループ末尾の yield 形 (if (!warpActive) yield; 等) を取り除く
  loopBody(blockNode) {
    const list = this.stmtList(blockNode);
    // stmtList は AST から直接作り直す必要があるため、ここでは生の文で判定する
    return list;
  }

  loopBodyStmts(blockNode) {
    const raw = [...blockNode.statements];
    // 末尾が yield 形の if 文なら落とす
    const isYieldIf = (st) => {
      if (!ts.isIfStatement(st)) return false;
      const condText = (st.expression ?? st.condition).getText(this.sf);
      if (!condText.includes('warpActive')) return false;
      const then = st.thenStatement;
      const isYield = (n) => ts.isExpressionStatement(n) && n.expression.kind === ts.SyntaxKind.YieldExpression;
      if (isYield(then)) return true;
      if (ts.isBlock(then) && then.statements.length === 1 && isYield(then.statements[0])) return true;
      return false;
    };
    if (raw.length && isYieldIf(raw[raw.length - 1])) raw.pop();
    const tmpBlock = ts.factory.createBlock(raw, true);
    const list = this.stmtList(tmpBlock);
    // 合成ブロックは end を持たないため、末尾側のコメントは元のブロック終端まで拾う
    list.push(...this.drainComments(blockNode.end));
    return list;
  }

  repeatPair(varStmt, forStmt) {
    const decl = varStmt.declarationList.declarations[0];
    if (!decl || !decl.initializer) return null;
    // initializer: Math.max(0, Math.floor(N(times)))
    let timesNode = decl.initializer;
    if (ts.isCallExpression(timesNode)) {
      // Math.max(0, Math.floor(N(t))) -> t は最内の引数
      let n = timesNode;
      while (ts.isCallExpression(n) && n.arguments.length) {
        const last = n.arguments[n.arguments.length - 1];
        if (ts.isCallExpression(last)) { n = last; continue; }
        break;
      }
      // n は N(t) のはず
      if (this.isWrapperCall(n, 'N')) timesNode = n.arguments[0];
      else timesNode = n;
    }
    if (!ts.isBlock(forStmt.statement)) return null;
    return {
      s: 'block', op: 'control_repeat', fields: {},
      inputs: { TIMES: this.expr(timesNode) },
      body: this.loopBodyStmts(forStmt.statement), body2: [],
    };
  }

  stmt(st) {
    // if / if-else
    if (ts.isIfStatement(st)) {
      let cond = null;
      const ifCond = st.expression ?? st.condition;
      if (!(this.isWrapperCall(ifCond, 'B') && ifCond.arguments[0].kind === ts.SyntaxKind.FalseKeyword)) {
        cond = this.expr(ifCond);
      }
      const inputs = {};
      if (cond) inputs.CONDITION = cond;
      const thenList = ts.isBlock(st.thenStatement) ? this.stmtList(st.thenStatement) : this.stmtList(ts.factory.createBlock([st.thenStatement], true));
      if (st.elseStatement) {
        const elseList = ts.isBlock(st.elseStatement) ? this.stmtList(st.elseStatement) : this.stmtList(ts.factory.createBlock([st.elseStatement], true));
        return { s: 'block', op: 'control_if_else', fields: {}, inputs, body: thenList, body2: elseList };
      }
      return { s: 'block', op: 'control_if', fields: {}, inputs, body: thenList, body2: [] };
    }
    // while: repeat_until / forever
    if (ts.isWhileStatement(st)) {
      const body = ts.isBlock(st.statement) ? this.loopBodyStmts(st.statement) : [];
      const whileCond = st.expression ?? st.condition;
      if (whileCond.kind === ts.SyntaxKind.TrueKeyword) {
        return { s: 'block', op: 'control_forever', fields: {}, inputs: {}, body, body2: [] };
      }
      // while (!B(cond))
      let condNode = whileCond;
      if (ts.isPrefixUnaryExpression(condNode) && condNode.operator === ts.SyntaxKind.ExclamationToken) {
        condNode = condNode.operand;
      }
      return {
        s: 'block', op: 'control_repeat_until', fields: {},
        inputs: { CONDITION: this.expr(condNode) }, body, body2: [],
      };
    }
    // try { ... } finally { ... } (warp 手順のラッパ)
    if (ts.isTryStatement(st)) {
      return this.stmtList(st.tryBlock);
    }
    if (ts.isReturnStatement(st)) return '__return_marker__' in this ? null : { s: '__return' };
    if (ts.isExpressionStatement(st)) return this.exprStmt(st.expression);
    if (ts.isVariableStatement(st)) {
      this.errors.push('bare variable statement: ' + st.getText(this.sf).slice(0, 60));
      return 'SKIP';
    }
    this.errors.push('stmt kind ' + ts.SyntaxKind[st.kind] + ': ' + st.getText(this.sf).slice(0, 60));
    return 'SKIP';
  }

  exprStmt(node) {
    // yield 系
    if (node.kind === ts.SyntaxKind.YieldExpression) {
      if (node.asteriskToken) {
        const inner = node.expression;
        if (ts.isCallExpression(inner) && ts.isPropertyAccessExpression(inner.expression) && ts.isThis(inner.expression.expression)) {
          const methodName = inner.expression.name.text;
          const bm = [...this.bm.methods].find(m => m.method === methodName);
          if (bm && bm.kind === 'procedure') {
            const inputs = {};
            bm.args.forEach((a, i) => { inputs[a.id] = this.expr(inner.arguments[i]); });
            return { s: 'block', op: 'procedures_call', fields: { __proccode: bm.proccode }, inputs, body: [], body2: [] };
          }
          this.errors.push('yield* unknown method ' + methodName);
          return 'SKIP';
        }
        if (ts.isCallExpression(inner) && ts.isPropertyAccessExpression(inner.expression) &&
            inner.expression.name.text === 'askGen') {
          return { s: 'block', op: 'sensing_askandwait', fields: {}, inputs: { QUESTION: this.expr(inner.arguments[0]) }, body: [], body2: [] };
        }
        this.errors.push('yield* unknown: ' + node.getText(this.sf).slice(0, 60));
        return 'SKIP';
      }
      const arg = node.expression;
      if (arg && ts.isObjectLiteralExpression(arg)) {
        const props = {};
        for (const p of arg.properties) {
          if (ts.isPropertyAssignment(p)) props[p.name.text] = p.initializer;
        }
        if (props.waitSeconds) {
          return { s: 'block', op: 'control_wait', fields: {}, inputs: { DURATION: this.expr(props.waitSeconds) }, body: [], body2: [] };
        }
        if (props.waitUntil) {
          const arrow = props.waitUntil;
          const bodyNode = ts.isArrowFunction(arrow) ? arrow.body : null;
          return { s: 'block', op: 'control_wait_until', fields: {}, inputs: { CONDITION: this.expr(bodyNode) }, body: [], body2: [] };
        }
      }
      this.errors.push('bare yield');
      return 'SKIP';
    }
    // 代入
    if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
      return this.assignStmt(node);
    }
    // 呼び出し文
    if (ts.isCallExpression(node)) return this.callStmt(node);
    this.errors.push('exprStmt: ' + node.getText(this.sf).slice(0, 60));
    return 'SKIP';
  }

  assignStmt(node) {
    const target = node.left;
    const value = node.right;
    // this.size = N(x) -> looks_setsizeto
    if (ts.isPropertyAccessExpression(target) && ts.isThis(target.expression)) {
      if (target.name.text === 'size') {
        return { s: 'block', op: 'looks_setsizeto', fields: {}, inputs: { SIZE: this.expr(value) }, body: [], body2: [] };
      }
      if (target.name.text === 'rotationStyle') {
        const v = ts.isStringLiteral(value) ? value.text : '?';
        return { s: 'block', op: 'motion_setrotationstyle', fields: { STYLE: v }, inputs: {}, body: [], body2: [] };
      }
      if (target.name.text === 'visible') {
        const isTrue = value.kind === ts.SyntaxKind.TrueKeyword;
        return { s: 'block', op: isTrue ? 'looks_show' : 'looks_hide', fields: {}, inputs: {}, body: [], body2: [] };
      }
    }
    const vr = this.varRefOf(target);
    if (vr) {
      const field = { VARIABLE: [vr.name, vr.id] };
      // ref = N(ref) + N(delta) -> changevariableby
      if (ts.isBinaryExpression(value) && value.operatorToken.kind === ts.SyntaxKind.PlusToken) {
        const leftCanon = this.expr(value.left);
        if (JSON.stringify(leftCanon) === JSON.stringify(vr)) {
          return { s: 'block', op: 'data_changevariableby', fields: field, inputs: { VALUE: this.expr(value.right) }, body: [], body2: [] };
        }
      }
      return { s: 'block', op: 'data_setvariableto', fields: field, inputs: { VALUE: this.expr(value) }, body: [], body2: [] };
    }
    this.errors.push('assign target: ' + target.getText(this.sf).slice(0, 60));
    return 'SKIP';
  }

  callStmt(node) {
    const callee = node.expression;
    if (!ts.isPropertyAccessExpression(callee)) {
      this.errors.push('callStmt callee: ' + node.getText(this.sf).slice(0, 60));
      return 'SKIP';
    }
    const name = callee.name.text;
    const obj = callee.expression;
    const A = node.arguments;
    const B1 = (op, inputs, fields = {}) => ({ s: 'block', op, fields, inputs, body: [], body2: [] });
    // G.cloudSet("名前", 値)
    if (ts.isIdentifier(obj) && obj.text === 'G' && name === 'cloudSet') {
      const nm = ts.isStringLiteral(A[0]) ? A[0].text : '?';
      const v = this.ctx.cloudVarsByName.get(nm);
      const field = { VARIABLE: [nm, v ? v.id : null] };
      const value = A[1];
      if (ts.isBinaryExpression(value) && value.operatorToken.kind === ts.SyntaxKind.PlusToken) {
        const leftCanon = this.expr(value.left);
        if (leftCanon.e === 'var' && leftCanon.name === nm) {
          return B1('data_changevariableby', { VALUE: this.expr(value.right) }, field);
        }
      }
      return B1('data_setvariableto', { VALUE: this.expr(value) }, field);
    }
    // リスト変更
    const lr = this.listRefOf(obj);
    if (lr) {
      const F = { LIST: [lr.name, lr.id] };
      if (name === 'add') return B1('data_addtolist', { ITEM: this.expr(A[0]) }, F);
      if (name === 'delete') return B1('data_deleteoflist', { INDEX: this.expr(A[0]) }, F);
      if (name === 'deleteAll') return B1('data_deletealloflist', {}, F);
      if (name === 'insert') return B1('data_insertatlist', { ITEM: this.expr(A[0]), INDEX: this.expr(A[1]) }, F);
      if (name === 'replace') return B1('data_replaceitemoflist', { INDEX: this.expr(A[0]), ITEM: this.expr(A[1]) }, F);
    }
    // this.rt.*
    if (ts.isPropertyAccessExpression(obj) && ts.isThis(obj.expression) && obj.name.text === 'rt') {
      if (name === 'broadcast') {
        const inner = A[0];
        let input;
        const unwrapped = this.isWrapperCall(inner, 'S') ? inner.arguments[0] : inner;
        if (ts.isStringLiteral(unwrapped)) {
          const id = this.ctx.broadcastsByName.get(unwrapped.text);
          input = { e: 'broadcast', name: unwrapped.text, id: id ?? null };
        } else {
          input = this.expr(inner);
        }
        return B1('event_broadcast', { BROADCAST_INPUT: input });
      }
      if (name === 'resetTimer') return B1('sensing_resettimer', {});
      if (name === 'stopOtherScriptsInSprite') return B1('control_stop', {}, { STOP_OPTION: 'other scripts in sprite' });
      if (name === 'stopAll') return { s: '__stopall' };
      if (name === 'soundPlay') {
        const asset = ts.isStringLiteral(A[0]) ? A[0].text : '?';
        const nm = this.soundNameByAsset.get(asset) || '?';
        return B1('sound_play', { SOUND_MENU: { e: 'soundmenu', v: nm } });
      }
    }
    // this.rt.penLayer.clear()
    if (ts.isPropertyAccessExpression(obj) && obj.name.text === 'penLayer') {
      if (name === 'clear') return B1('pen_clear', {});
    }
    if (ts.isThis(obj)) {
      switch (name) {
        case 'moveSteps': return B1('motion_movesteps', { STEPS: this.expr(A[0]) });
        case 'gotoXY': return B1('motion_gotoxy', { X: this.expr(A[0]), Y: this.expr(A[1]) });
        case 'setX': return B1('motion_setx', { X: this.expr(A[0]) });
        case 'setY': return B1('motion_sety', { Y: this.expr(A[0]) });
        case 'changeXBy': return B1('motion_changexby', { DX: this.expr(A[0]) });
        case 'changeYBy': return B1('motion_changeyby', { DY: this.expr(A[0]) });
        case 'pointInDirection': {
          // atan2 形は pointtowards (_mouse_)
          if (A[0].getText(this.sf).includes('Math.atan2')) {
            return B1('motion_pointtowards', { TOWARDS: { e: 'str', v: '_mouse_' } });
          }
          return B1('motion_pointindirection', { DIRECTION: this.expr(A[0]) });
        }
        case 'turnRight': return B1('motion_turnright', { DEGREES: this.expr(A[0]) });
        case 'turnLeft': return B1('motion_turnleft', { DEGREES: this.expr(A[0]) });
        case 'switchCostume': return B1('looks_switchcostumeto', { COSTUME: this.expr(A[0]) });
        case 'nextCostume': return B1('looks_nextcostume', {});
        case 'clearEffects': return B1('looks_cleargraphiceffects', {});
        case 'setEffect': return B1('looks_seteffectto', { VALUE: this.expr(A[1]) }, { EFFECT: ts.isStringLiteral(A[0]) ? A[0].text : '?' });
        case 'changeEffect': return B1('looks_changeeffectby', { CHANGE: this.expr(A[1]) }, { EFFECT: ts.isStringLiteral(A[0]) ? A[0].text : '?' });
        case 'penDown': return B1('pen_penDown', {});
        case 'penUp': return B1('pen_penUp', {});
        case 'stamp': return B1('pen_stamp', {});
        case 'setPenColor': {
          const c = this.expr(A[0]);
          if (c.e === 'str' && /^#[0-9a-fA-F]{6}$/.test(c.v)) c.e = 'color';
          return B1('pen_setPenColorToColor', { COLOR: c });
        }
        case 'setPenSize': return B1('pen_setPenSizeTo', { SIZE: this.expr(A[0]) });
        case 'changePenSize': return B1('pen_changePenSizeBy', { SIZE: this.expr(A[0]) });
        case 'setPenParam': return B1('pen_setPenColorParamTo', { COLOR_PARAM: this.expr(A[0]), VALUE: this.expr(A[1]) });
        case 'changePenParam': return B1('pen_changePenColorParamBy', { COLOR_PARAM: this.expr(A[0]), VALUE: this.expr(A[1]) });
        case 'playSoundByName': return B1('sound_play', { SOUND_MENU: this.expr(A[0]) });
      }
    }
    this.errors.push('callStmt: ' + node.getText(this.sf).slice(0, 70));
    return 'SKIP';
  }

  // スキップするメソッド (デッド断片) の範囲にあるコメントを読み飛ばす
  skipPast(pos) {
    while (this.commentIdx < this.comments.length && this.comments[this.commentIdx].pos < pos) {
      this.commentIdx++;
    }
  }

  // メソッド本体 -> 文の正規形リスト
  methodCanon(methodNode, bmEntry) {
    this.argsByIdent = new Map();
    if (bmEntry.kind === 'procedure') {
      const placeholders = [...bmEntry.proccode.matchAll(/%([sb])/g)].map(m => m[1]);
      bmEntry.args.forEach((a, i) => {
        this.argsByIdent.set(a.ident, {
          name: a.name,
          reporterOp: placeholders[i] === 'b' ? 'argument_reporter_boolean' : 'argument_reporter_string_number',
        });
      });
    }
    let bodyBlock = methodNode.body;
    if (!bodyBlock) return [];
    let stmts = bodyBlock.statements;
    // warp 手順: pushWarp(); try { ... } finally
    const tryStmt = stmts.find(s => ts.isTryStatement(s));
    if (tryStmt) {
      return this.stmtList(tryStmt.tryBlock);
    }
    return this.stmtList(bodyBlock);
  }
}

// ---------- 比較 ----------
function stableStringify(v) {
  if (Array.isArray(v)) return '[' + v.map(stableStringify).join(',') + ']';
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + stableStringify(v[k])).join(',') + '}';
  }
  return JSON.stringify(v);
}

function firstDiff(a, b, pathStr) {
  if (stableStringify(a) === stableStringify(b)) return null;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return `${pathStr}: length ${a.length} (orig) vs ${b.length} (ts)`;
    for (let i = 0; i < a.length; i++) {
      const d = firstDiff(a[i], b[i], `${pathStr}[${i}]`);
      if (d) return d;
    }
    return null;
  }
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) {
      // 順変換の入力デフォルトは "0": 入力欠落と num 0 は等価として扱う
      const isDefaultZero = (v) => v && v.e === 'num' && v.v === '0' && Object.keys(v).length === 2;
      if (!(k in a)) {
        if (isDefaultZero(b[k])) continue;
        return `${pathStr}.${k}: only in ts (${JSON.stringify(b[k]).slice(0, 120)})`;
      }
      if (!(k in b)) {
        if (isDefaultZero(a[k])) continue;
        return `${pathStr}.${k}: only in orig (${JSON.stringify(a[k]).slice(0, 120)})`;
      }
      const d = firstDiff(a[k], b[k], `${pathStr}.${k}`);
      if (d) return d;
    }
    return null;
  }
  return `${pathStr}: ${JSON.stringify(a)} (orig) vs ${JSON.stringify(b)} (ts)`;
}

function sanitizeJs(name) {
  let s = String(name).replace(/[^\p{L}\p{N}_]/gu, '_').replace(/^_+|_+$/g, '');
  if (!s) s = 'v';
  if (/^\d/.test(s)) s = '_' + s;
  return s;
}

// ---------- main ----------
function main() {
  const args = process.argv.slice(2);
  const check = args.includes('--check');
  const verbose = args.includes('--verbose');
  const targetFilter = args.includes('--target') ? args[args.indexOf('--target') + 1] : null;
  if (args.includes('--build')) {
    buildSb3(args[args.indexOf('--build') + 1]);
    return;
  }
  if (!check) {
    console.error('使い方: --check (Stage A) または --build <out.sb3> (Stage B)');
    process.exit(2);
  }
  const pj = JSON.parse(readZipEntry(path.join(ROOT, 'original', 'TACT-AIM-16.8-original.sb3'), 'project.json').toString('utf8'));
  const blockmap = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'generated', 'blockmap.json'), 'utf8'));

  const ctx = {
    globalVars: new Map(blockmap.globals.variables.filter(v => !v.cloud && v.ident).map(v => [v.ident, v])),
    globalLists: new Map(blockmap.globals.lists.filter(v => v.ident).map(v => [v.ident, v])),
    cloudVarsByName: new Map(blockmap.globals.variables.filter(v => v.cloud).map(v => [v.name, v])),
    broadcastsByName: new Map(Object.entries(blockmap.broadcasts).map(([id, name]) => [name, id])),
  };

  let totalMethods = 0, okMethods = 0, totalErrors = 0;
  const failures = [];
  for (const bmTarget of blockmap.targets) {
    if (targetFilter && bmTarget.name !== targetFilter) continue;
    const pjTarget = pj.targets.find(t => t.name === bmTarget.name);
    const orig = new OrigTarget(pj, pjTarget, bmTarget, blockmap.globals);
    const fname = sanitizeJs(bmTarget.name) + '.ts';
    const fpath = path.join(ROOT, 'src', 'generated', fname);
    if (!fs.existsSync(fpath)) { console.error('missing generated file', fpath); continue; }
    let text = fs.readFileSync(fpath, 'utf8');
    // 順変換で落ちた孤児の引数レポーター (/* arg 名前 */ 0) を呼び出し形に戻す
    text = text.replace(/\/\* arg (.*?) \*\/ 0/g, (m, name) => '__orphanArg(' + JSON.stringify(name) + ')');
    const sf = ts.createSourceFile(fname, text, ts.ScriptTarget.Latest, true);
    const tt = new TsTarget(sf, bmTarget, ctx);
    const classDecl = sf.statements.find(s => ts.isClassDeclaration(s));
    const methodNodes = new Map();
    for (const member of classDecl.members) {
      if (ts.isMethodDeclaration(member) && member.name) methodNodes.set(member.name.text, member);
    }
    let tOk = 0, tAll = 0;
    for (const m of bmTarget.methods) {
      if (m.kind === 'script' && !(m.hat || '').startsWith('event_')) {
        // デッド断片は対象外だが、その範囲のコメントは読み飛ばす (後続メソッドへの混入防止)
        const skipNode = methodNodes.get(m.method);
        if (skipNode) tt.skipPast(skipNode.end);
        continue;
      }
      totalMethods++; tAll++;
      const node = methodNodes.get(m.method);
      if (!node) { failures.push(`${bmTarget.name}/${m.method}: TS method not found`); continue; }
      const origCanon = orig.methodCanon(m);
      const tsCanon = tt.methodCanon(node, m);
      if (process.env.DEBUG_METHOD === `${bmTarget.name}/${m.method}`) {
        let o = origCanon, t = tsCanon;
        if (process.env.DEBUG_PATH) {
          for (const seg of process.env.DEBUG_PATH.split('.')) {
            const mm = seg.match(/^(\w+)\[(\d+)\]$/);
            if (mm) {
              if (Array.isArray(o) && mm[1] === 'body' && o === origCanon) { o = o[Number(mm[2])]; t = t[Number(mm[2])]; }
              else { o = o?.[mm[1]]?.[Number(mm[2])]; t = t?.[mm[1]]?.[Number(mm[2])]; }
            }
            else { o = o?.[seg]; t = t?.[seg]; }
          }
        }
        console.log('ORIG:', String(JSON.stringify(o, null, 1)).slice(0, 3000));
        console.log('TS:', String(JSON.stringify(t, null, 1)).slice(0, 3000));
      }
      const d = firstDiff(origCanon, tsCanon, 'body');
      if (d === null) { okMethods++; tOk++; }
      else failures.push(`${bmTarget.name}/${m.method}: ${d}`);
      if (tt.errors.length) {
        totalErrors += tt.errors.length;
        if (verbose) for (const e of tt.errors) failures.push(`${bmTarget.name}/${m.method}: ERR ${e}`);
        tt.errors = [];
      }
    }
    console.log(`${bmTarget.name}: ${tOk}/${tAll} methods match`);
  }
  console.log(`TOTAL: ${okMethods}/${totalMethods} methods match, ts-side errors: ${totalErrors}`);
  const show = failures.slice(0, 40);
  for (const f of show) console.log('MISMATCH:', f);
  if (failures.length > show.length) console.log(`... and ${failures.length - show.length} more`);
  process.exit(okMethods === totalMethods && totalErrors === 0 ? 0 : 1);
}


// ---------- Stage B: ブロック JSON の生成 (ID は blockmap の出現順を再利用) ----------
const MENU_POSITIONS = {
  // [親 opcode, 入力名] -> [メニュー opcode, フィールド名]
  'looks_switchcostumeto/COSTUME': ['looks_costume', 'COSTUME'],
  'sensing_keypressed/KEY_OPTION': ['sensing_keyoptions', 'KEY_OPTION'],
  'sensing_distanceto/DISTANCETOMENU': ['sensing_distancetomenu', 'DISTANCETOMENU'],
  'motion_pointtowards/TOWARDS': ['motion_pointtowards_menu', 'TOWARDS'],
  'pen_setPenColorParamTo/COLOR_PARAM': ['pen_menu_colorParam', 'colorParam'],
  'pen_changePenColorParamBy/COLOR_PARAM': ['pen_menu_colorParam', 'colorParam'],
  'sensing_of/OBJECT': ['sensing_of_object_menu', 'OBJECT'],
};
const SPECIAL_INDEX = new Set(['last', 'random', 'all']);
const INDEX_PARENTS = new Set(['data_itemoflist', 'data_deleteoflist', 'data_insertatlist']);

let freshIdCounter = 0;
function freshId() {
  freshIdCounter++;
  return 'det' + freshIdCounter.toString(36) + 'x' + Date.now().toString(36);
}

class Emitter {
  constructor(origBlocks, bmMethod) {
    this.orig = origBlocks;         // 元 target の blocks 辞書
    this.queue = [...(bmMethod.blocks || [])]; // 出現順の元ブロック ID
    this.qi = 0;
    this.out = {};                   // id -> block
    this.bmMethod = bmMethod;
  }

  takeId() {
    if (this.qi < this.queue.length) return this.queue[this.qi++];
    return freshId();
  }

  // 元ブロックのクローン (モニター / 孤児レポーター / そのまま残すもの用)
  cloneOrig(id, parent) {
    const src = this.orig[id];
    if (!src) return null;
    const b = JSON.parse(JSON.stringify(src));
    b.parent = parent;
    b.topLevel = false;
    delete b.x; delete b.y;
    this.out[id] = b;
    return b;
  }

  // 原作の親ブロックが持つ同名入力 (位置対応で復元する際の参照)
  origInput(parentId, inputName) {
    const p = this.orig[parentId];
    if (!p || !p.inputs) return null;
    const inp = p.inputs[inputName];
    return Array.isArray(inp) ? inp : null;
  }

  // 式ノード -> 入力 JSON ([type, ...])。必要ならブロックを this.out へ追加する
  emitInput(node, parentId, parentOp, inputName) {
    if (!node) return null;
    const oi = this.origInput(parentId, inputName);
    // リテラル入力は、値が一致すれば原作の種別ごとそのまま再利用する
    // (type 1 = リテラルのみ / type 3 = リテラル + シャドウの形も原作にある)
    if (oi && (oi[0] === 1 || oi[0] === 3) && Array.isArray(oi[1])) {
      const lit = oi[1];
      const same =
        (node.e === 'num' && [4, 5, 6, 7, 8].includes(lit[0]) && Number(lit[1]) === Number(node.v)) ||
        (node.e === 'str' && lit[0] === 10 && String(lit[1]) === node.v) ||
        (node.e === 'str' && [4, 5, 6, 7, 8].includes(lit[0]) && String(lit[1]) === node.v) ||
        (node.e === 'color' && lit[0] === 9 && String(lit[1]) === node.v) ||
        (node.e === 'var' && lit[0] === 12 && lit[1] === node.name && lit[2] === node.id) ||
        (node.e === 'listref' && lit[0] === 13 && lit[1] === node.name && lit[2] === node.id) ||
        (node.e === 'broadcast' && lit[0] === 11 && lit[1] === node.name && lit[2] === node.id);
      if (same) return JSON.parse(JSON.stringify(oi));
    }
    switch (node.e) {
      case 'num': return [1, [4, node.v]];
      case 'str': {
        const menu = MENU_POSITIONS[parentOp + '/' + inputName];
        if (menu) {
          const mid = this.takeId();
          this.out[mid] = {
            opcode: menu[0], next: null, parent: parentId,
            inputs: {}, fields: { [menu[1]]: [node.v, null] },
            shadow: true, topLevel: false,
          };
          if (oi && oi[0] === 1 && oi[1] === mid) return [1, mid];
          return [2, mid];
        }
        if (inputName === 'INDEX' && INDEX_PARENTS.has(parentOp) && SPECIAL_INDEX.has(node.v)) {
          return [1, [7, node.v]];
        }
        return [1, [10, node.v]];
      }
      case 'color': return [1, [9, node.v]];
      case 'var': return [1, [12, node.name, node.id]];
      case 'listref': return [1, [13, node.name, node.id]];
      case 'broadcast': return [1, [11, node.name, node.id]];
      case 'soundmenu': {
        const mid = this.takeId();
        this.out[mid] = {
          opcode: 'sound_sounds_menu', next: null, parent: parentId,
          inputs: {}, fields: { SOUND_MENU: [node.v, null] },
          shadow: true, topLevel: false,
        };
        if (oi && oi[0] === 1 && oi[1] === mid) return [1, mid];
        return [2, mid];
      }
      case 'block': {
        const id = this.takeId();
        if (node.op === '__orphan_arg') {
          const b = this.cloneOrig(id, parentId);
          if (b) return [2, id];
        }
        const b = {
          opcode: node.op, next: null, parent: parentId,
          inputs: {}, fields: {}, shadow: false, topLevel: false,
        };
        if (this.orig[id] && this.orig[id].comment) b.comment = this.orig[id].comment;
        if (this.orig[id] && this.orig[id].mutation) b.mutation = JSON.parse(JSON.stringify(this.orig[id].mutation));
        this.out[id] = b;
        for (const [k, v] of Object.entries(node.fields || {})) {
          b.fields[k] = Array.isArray(v) ? [...v] : [v, null];
        }
        if (node.op === 'procedures_call') {
          if (!b.mutation) b.mutation = this.callMutation(node.fields.__proccode);
          delete b.fields.__proccode;
        }
        for (const [k, v] of Object.entries(node.inputs || {})) {
          const inp = this.emitInput(v, id, node.op, k);
          if (inp) b.inputs[k] = inp;
        }
        if (oi && oi[1] === id) {
          if (oi[0] === 3 && oi.length > 2) return [3, id, JSON.parse(JSON.stringify(oi[2]))];
          if (oi[0] === 1) return [1, id];
        }
        return [2, id];
      }
      default:
        throw new Error('emitInput: unknown node ' + JSON.stringify(node).slice(0, 80));
    }
  }

  callMutation(proccode) {
    for (const b of Object.values(this.orig)) {
      if (b && b.opcode === 'procedures_call' && b.mutation && b.mutation.proccode === proccode) {
        return JSON.parse(JSON.stringify(b.mutation));
      }
    }
    const argIds = this.bmMethod.kind === 'procedure' ? [] : [];
    return { tagName: 'mutation', children: [], proccode, argumentids: JSON.stringify(argIds), warp: 'false' };
  }

  // 文リスト -> 先頭ブロック ID (なければ null)。各ブロックを this.out へ追加。
  // ID は順変換の訪問順 (自ブロック -> 入力 -> SUBSTACK -> SUBSTACK2 -> 次の文) に消費する。
  emitStmtList(list, parentId) {
    if (!list || list.length === 0) return null;
    return this.emitChain(list, 0, parentId);
  }

  emitChain(list, i, parentId, prevId = null) {
    if (i >= list.length) return null;
    const node = list[i];
    const id = this.takeId();
    const myParent = i === 0 ? parentId : prevId;
    let b;
    if (node.s === 'monitor') {
      b = this.cloneOrig(id, myParent);
      if (!b) {
        b = { opcode: 'data_showvariable', next: null, parent: parentId, inputs: {}, fields: {}, shadow: false, topLevel: false };
        this.out[id] = b;
      }
    } else {
      b = {
        opcode: node.op, next: null, parent: myParent,
        inputs: {}, fields: {}, shadow: false, topLevel: false,
      };
      if (this.orig[id] && this.orig[id].comment) b.comment = this.orig[id].comment;
      if (this.orig[id] && this.orig[id].mutation) b.mutation = JSON.parse(JSON.stringify(this.orig[id].mutation));
      this.out[id] = b;
      for (const [k, v] of Object.entries(node.fields || {})) {
        if (k === '__proccode') continue;
        b.fields[k] = Array.isArray(v) ? [...v] : [v, null];
      }
      if (node.op === 'procedures_call' && !b.mutation) {
        b.mutation = this.callMutation(node.fields.__proccode);
      }
      for (const [k, v] of Object.entries(node.inputs || {})) {
        const inp = this.emitInput(v, id, node.op, k);
        if (inp) b.inputs[k] = inp;
      }
      if (node.body && node.body.length) {
        const first = this.emitStmtList(node.body, id);
        if (first) b.inputs.SUBSTACK = [2, first];
      }
      if (node.body2 && node.body2.length) {
        const first = this.emitStmtList(node.body2, id);
        if (first) b.inputs.SUBSTACK2 = [2, first];
      }
    }
    b.next = this.emitChain(list, i + 1, parentId, id);
    return id;
  }
}

// ---------- zip 書き出し (stored, CRC32) ----------
const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function readAllZipEntries(zipPath) {
  const buf = fs.readFileSync(zipPath);
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let n = 0; n < count; n++) {
    const method = buf.readUInt16LE(off + 10);
    const csize = buf.readUInt32LE(off + 20);
    const nlen = buf.readUInt16LE(off + 28);
    const elen = buf.readUInt16LE(off + 30);
    const clen = buf.readUInt16LE(off + 32);
    const lhofs = buf.readUInt32LE(off + 42);
    const name = buf.toString('utf8', off + 46, off + 46 + nlen);
    const lnlen = buf.readUInt16LE(lhofs + 26);
    const lelen = buf.readUInt16LE(lhofs + 28);
    const raw = buf.subarray(lhofs + 30 + lnlen + lelen, lhofs + 30 + lnlen + lelen + csize);
    const data = method === 0 ? Buffer.from(raw) : zlib.inflateRawSync(raw);
    entries.push({ name, data });
    off += 46 + nlen + elen + clen;
  }
  return entries;
}
function writeZip(zipPath, entries) {
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const crc = crc32(data);
    const packed = zlib.deflateRawSync(data, { level: 6 });
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0x0800, 6); // UTF-8 flag
    lh.writeUInt16LE(8, 8);      // deflate
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(packed.length, 18);
    lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    chunks.push(lh, nameBuf, packed);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt16LE(8, 10);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(packed.length, 20);
    ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt32LE(offset, 42);
    central.push(ch, nameBuf);
    offset += 30 + nameBuf.length + packed.length;
  }
  const centralSize = central.reduce((s, c) => s + c.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralSize, 12);
  eocd.writeUInt32LE(offset, 16);
  fs.writeFileSync(zipPath, Buffer.concat([...chunks, ...central, eocd]));
}

// ---------- Stage B: .sb3 の組み立て ----------
function buildSb3(outPath) {
  const sb3Path = path.join(ROOT, 'original', 'TACT-AIM-16.8-original.sb3');
  const pj = JSON.parse(readZipEntry(sb3Path, 'project.json').toString('utf8'));
  const blockmap = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'generated', 'blockmap.json'), 'utf8'));
  const ctx = {
    globalVars: new Map(blockmap.globals.variables.filter(v => !v.cloud && v.ident).map(v => [v.ident, v])),
    globalLists: new Map(blockmap.globals.lists.filter(v => v.ident).map(v => [v.ident, v])),
    cloudVarsByName: new Map(blockmap.globals.variables.filter(v => v.cloud).map(v => [v.name, v])),
    broadcastsByName: new Map(Object.entries(blockmap.broadcasts).map(([id, name]) => [name, id])),
  };
  let totalEmitted = 0, totalReused = 0;
  for (const bmTarget of blockmap.targets) {
    const pjTarget = pj.targets.find(t => t.name === bmTarget.name);
    if (!pjTarget) throw new Error('target not in project.json: ' + bmTarget.name);
    const fname = sanitizeJs(bmTarget.name) + '.ts';
    let text = fs.readFileSync(path.join(ROOT, 'src', 'generated', fname), 'utf8');
    text = text.replace(/\/\* arg (.*?) \*\/ 0/g, (m, name) => '__orphanArg(' + JSON.stringify(name) + ')');
    const sf = ts.createSourceFile(fname, text, ts.ScriptTarget.Latest, true);
    const tt = new TsTarget(sf, bmTarget, ctx);
    const classDecl = sf.statements.find(s => ts.isClassDeclaration(s));
    const methodNodes = new Map();
    for (const member of classDecl.members) {
      if (ts.isMethodDeclaration(member) && member.name) methodNodes.set(member.name.text, member);
    }
    const newBlocks = JSON.parse(JSON.stringify(pjTarget.blocks || {}));
    for (const m of bmTarget.methods) {
      const node = methodNodes.get(m.method);
      if (m.kind === 'script' && !(m.hat || '').startsWith('event_')) {
        if (node) tt.skipPast(node.end);
        continue; // デッド断片は原作のまま残す
      }
      if (!node) throw new Error(`method not found in TS: ${bmTarget.name}/${m.method}`);
      const tsCanon = tt.methodCanon(node, m);
      if (tt.errors.length) throw new Error(`${bmTarget.name}/${m.method}: ${tt.errors.join('; ')}`);
      const anchorId = m.kind === 'script' ? m.hatBlock : m.definitionBlock;
      const emitter = new Emitter(pjTarget.blocks, m);
      const firstId = emitter.emitStmtList(tsCanon, anchorId);
      if (emitter.qi !== (m.blocks || []).length) {
        throw new Error(`${bmTarget.name}/${m.method}: ID consumption ${emitter.qi} != blockmap ${m.blocks.length}`);
      }
      for (const id of m.blocks) delete newBlocks[id];
      Object.assign(newBlocks, emitter.out);
      newBlocks[anchorId] = { ...newBlocks[anchorId], next: firstId };
      totalEmitted += Object.keys(emitter.out).length;
      totalReused += emitter.qi;
    }
    pjTarget.blocks = newBlocks;
    console.log(`${bmTarget.name}: blocks now ${Object.keys(newBlocks).length}`);
  }
  const entries = readAllZipEntries(sb3Path);
  const pjJson = Buffer.from(JSON.stringify(pj), 'utf8');
  const outEntries = entries.map(e => e.name === 'project.json' ? { name: e.name, data: pjJson } : e);
  writeZip(outPath, outEntries);
  console.log(`wrote ${outPath}: emitted ${totalEmitted} blocks, reused IDs ${totalReused}`);
}

main();
