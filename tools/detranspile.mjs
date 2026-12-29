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
// 蒸留で改名されたリストのうち、初期値が空同士で機械的に対応付けできないもの
const DISTILLED_LIST_OVERRIDES = {
  // 'ターゲット名/蒸留側 ident': '原作リスト名'
  '開発者ツール/saveCode': 'セーブコード',
  '開発者ツール/workList': 'temp',
  // 17.1 で初期値が空になり内容一致で引けなくなったもの
  '開発者ツール/editBuffer': '開発者ツール',
  'Tutorial/Others/respawnCounts': 'Server changer',
};

class TsTarget {
  constructor(sf, bmTarget, ctx, opts = {}) {
    this.allSfs = Array.isArray(sf) ? sf : [sf];
    this.sf = this.allSfs[0];
    this.bm = bmTarget;
    this.ctx = ctx; // {globalVars, globalLists, broadcastsByName}
    this.distilled = !!opts.distilled;
    this.varsByIdent = new Map(bmTarget.variables.map(v => [v.ident, v]));
    this.listsByIdent = new Map(bmTarget.lists.map(l => [l.ident, l]));
    this.methodsByName = new Map(bmTarget.methods.map(m => [m.method, m]));
    this.soundNameByAsset = new Map(bmTarget.sounds.map(s => [s.assetFile, s.name]));
    this.argsByIdent = new Map(); // 手順内でのみ有効
    this.errors = [];
    // Stage D (蒸留対応) の状態
    this.envStack = [];      // {counts, locals, funcs, inline, tables} のフレーム列
    this.substStack = [];    // ローカル関数の実引数置換フレーム列
    this.localVars = new Map(); // TS ローカル名 -> {scratchName, id} (追加する Scratch 変数)
    this.moduleTables = new Map(); // モジュールレベル const の表データ (評価済み JS 値)
    this.declaredFields = new Set();
    if (this.distilled) this.initDistilled(opts.origLists || new Map());
    // コメント (モニター切替 / stop:) の位置収集（ファイル別）
    this.commentsBySf = new Map();
    for (const curSf of this.allSfs) {
      const list = [];
      const text = curSf.text;
      const re = /\/\*\s*(モニター表示の切替のみ[^*]*|stop:\s*[^*]*?)\s*\*\//g;
      let m;
      while ((m = re.exec(text)) !== null) {
        list.push({ pos: m.index, body: m[1] });
      }
      list.sort((a, b) => a.pos - b.pos);
      this.commentsBySf.set(curSf, list);
    }
    this.comments = this.commentsBySf.get(this.sf) || [];
    this.commentIdx = 0;
  }

  err(msg) { this.errors.push(msg); return { e: '__error', v: msg }; }

  // --- Stage D: 蒸留ファイルの ident 対応付け（単一ファイル / ディレクトリ分割両対応） ---
  initDistilled(origLists) {
    const classDecls = [];
    for (const curSf of this.allSfs) {
      for (const st of curSf.statements) {
        if (ts.isClassDeclaration(st)) classDecls.push(st);
      }
    }
    if (!classDecls.length) return;
    let varByNameMethod = null;
    for (const classDecl of classDecls) {
      for (const member of classDecl.members) {
        if (ts.isPropertyDeclaration(member) && member.name) this.declaredFields.add(member.name.text);
        if (!varByNameMethod && ts.isMethodDeclaration(member) && member.name && member.name.text === 'varByName') {
          varByNameMethod = member;
        }
      }
    }
    // varByName の case から「元の変数名 -> 蒸留 ident」を得て varsByIdent を組み直す
    if (varByNameMethod && varByNameMethod.body) {
      const inv = new Map();
      const walk = (n) => {
        if (ts.isCaseClause(n) && ts.isStringLiteral(n.expression)) {
          for (const s of n.statements) {
            if (ts.isReturnStatement(s) && s.expression && ts.isPropertyAccessExpression(s.expression) && ts.isThis(s.expression.expression)) {
              inv.set(n.expression.text, s.expression.name.text);
            }
          }
        }
        n.forEachChild(walk);
      };
      walk(varByNameMethod.body);
      if (inv.size) {
        const nameCount = new Map();
        for (const v of this.bm.variables) nameCount.set(v.name, (nameCount.get(v.name) || 0) + 1);
        const remapped = new Map();
        for (const v of this.bm.variables) {
          // 同名変数が複数ある場合 (Pen/All の a-e 2組) は varByName が片方しか
          // 指さないため、反転で対応付けを壊さないよう元の ident を維持する
          const target = nameCount.get(v.name) === 1 ? (inv.get(v.name) || v.ident) : v.ident;
          remapped.set(target, v);
        }
        this.varsByIdent = remapped;
      }
    }
    // リストは SList 初期値の内容一致で対応付ける
    const origByContent = new Map();
    for (const [lname, values] of origLists) {
      const key = JSON.stringify(values.map(String));
      if (!origByContent.has(key)) origByContent.set(key, []);
      origByContent.get(key).push(lname);
    }
    const remappedLists = new Map(this.listsByIdent);
    for (const classDecl of classDecls) {
      for (const member of classDecl.members) {
        if (!ts.isPropertyDeclaration(member) || !member.name || !member.initializer) continue;
        const init = member.initializer;
        if (!ts.isNewExpression(init) || !ts.isIdentifier(init.expression) || init.expression.text !== 'SList') continue;
        const dIdent = member.name.text;
        const vals = init.arguments && init.arguments.length ? this.literalValue(init.arguments[0]) : undefined;
        let origName = null;
        if (Array.isArray(vals)) {
          const cands = origByContent.get(JSON.stringify(vals.map(String))) || [];
          if (cands.length === 1) origName = cands[0];
        }
        if (!origName) origName = DISTILLED_LIST_OVERRIDES[this.bm.name + '/' + dIdent] || null;
        const entry = origName ? this.bm.lists.find(l => l.name === origName) : this.listsByIdent.get(dIdent);
        if (entry) remappedLists.set(dIdent, entry);
        else if (!remappedLists.has(dIdent)) this.errors.push('distilled list mapping failed: ' + dIdent);
      }
    }
    if (remappedLists.size) this.listsByIdent = remappedLists;
    // モジュールレベルの const 表 (TURRET_POSITIONS 等)
    for (const curSf of this.allSfs) {
      for (const st of curSf.statements) {
        if (!ts.isVariableStatement(st)) continue;
        for (const d of st.declarationList.declarations) {
          if (!ts.isIdentifier(d.name) || !d.initializer) continue;
          const v = this.literalValue(d.initializer);
          if (v !== undefined) this.moduleTables.set(d.name.text, v);
        }
      }
    }
  }

  // リテラル / 配列 / オブジェクトリテラルを JS 値へ評価する (できなければ undefined)
  literalValue(node) {
    if (!node) return undefined;
    switch (node.kind) {
      case ts.SyntaxKind.StringLiteral:
      case ts.SyntaxKind.NoSubstitutionTemplateLiteral:
        return node.text;
      case ts.SyntaxKind.NumericLiteral:
        return Number(node.text);
      case ts.SyntaxKind.TrueKeyword: return true;
      case ts.SyntaxKind.FalseKeyword: return false;
      case ts.SyntaxKind.NullKeyword: return null;
      case ts.SyntaxKind.PrefixUnaryExpression: {
        const v = this.literalValue(node.operand);
        if (typeof v !== 'number') return undefined;
        if (node.operator === ts.SyntaxKind.MinusToken) return -v;
        if (node.operator === ts.SyntaxKind.PlusToken) return v;
        return undefined;
      }
      case ts.SyntaxKind.ArrayLiteralExpression: {
        const out = [];
        for (const el of node.elements) {
          const v = this.literalValue(el);
          if (v === undefined) return undefined;
          out.push(v);
        }
        return out;
      }
      case ts.SyntaxKind.ObjectLiteralExpression: {
        const out = {};
        for (const p of node.properties) {
          if (!ts.isPropertyAssignment(p)) return undefined;
          const key = ts.isStringLiteral(p.name) || ts.isIdentifier(p.name) ? p.name.text : null;
          if (key === null) return undefined;
          const v = this.literalValue(p.initializer);
          if (v === undefined) return undefined;
          out[key] = v;
        }
        return out;
      }
      default:
        return undefined;
    }
  }

  // 評価済み JS 値 -> 正規形
  valueCanon(v) {
    if (typeof v === 'string') return { e: 'str', v };
    if (typeof v === 'number') return { e: 'num', v: canonNum(String(v)) };
    if (typeof v === 'boolean') return { e: 'bool', v };
    if (Array.isArray(v)) return { e: '__array', items: v.map(x => this.valueCanon(x)) };
    return this.err('valueCanon: ' + typeof v);
  }

  // TS ローカル / 余分なフィールドに対応する Scratch 変数を用意する
  scratchVar(tsName) {
    const existing = this.localVars.get(tsName);
    if (existing) return existing;
    const taken = new Set();
    for (const v of this.bm.variables) taken.add(v.name);
    for (const l of this.bm.lists) taken.add(l.name);
    for (const v of this.ctx.globalVars.values()) taken.add(v.name);
    for (const l of this.ctx.globalLists.values()) taken.add(l.name);
    for (const lv of this.localVars.values()) taken.add(lv.name);
    const scratchName = taken.has(tsName) ? 'ts_' + tsName : tsName;
    const entry = { name: scratchName, id: 'tsv_' + this.bm.name.replace(/[^\p{L}\p{N}]/gu, '_') + '_' + tsName };
    this.localVars.set(tsName, entry);
    return entry;
  }

  // 動的インデックスで参照される表を初期値付き Scratch リストとして実体化する
  tableList(tsName, values) {
    if (!this.localLists) this.localLists = new Map();
    const existing = this.localLists.get(tsName);
    if (existing) return existing;
    const entry = {
      name: 'ts_' + tsName,
      id: 'tsl_' + this.bm.name.replace(/[^\p{L}\p{N}]/gu, '_') + '_' + tsName,
      values: values.map(v => (typeof v === 'string' ? v : String(v))),
    };
    this.localLists.set(tsName, entry);
    return entry;
  }

  // レコード表をキー/値の2リストとして実体化する
  tableRecordLists(tsName, record) {
    if (!this.localLists) this.localLists = new Map();
    const kKey = tsName + ':keys';
    const vKey = tsName + ':values';
    if (!this.localLists.has(kKey)) {
      const base = 'tsl_' + this.bm.name.replace(/[^\p{L}\p{N}]/gu, '_') + '_' + tsName;
      this.localLists.set(kKey, {
        name: 'ts_' + tsName + '_keys', id: base + '_keys',
        values: Object.keys(record).map(String),
      });
      this.localLists.set(vKey, {
        name: 'ts_' + tsName + '_vals', id: base + '_vals',
        values: Object.values(record).map(v => String(v)),
      });
    }
    return [this.localLists.get(kKey), this.localLists.get(vKey)];
  }

  envLookup(kind, name) {
    for (let i = this.envStack.length - 1; i >= 0; i--) {
      const f = this.envStack[i];
      if (f[kind] && f[kind].has(name)) return f[kind].get(name);
    }
    return undefined;
  }
  envHasLocal(name) {
    for (let i = this.envStack.length - 1; i >= 0; i--) {
      if (this.envStack[i].locals.has(name)) return true;
    }
    return false;
  }
  newEnvFrame() {
    return { counts: new Map(), locals: new Set(), funcs: new Map(), inline: new Map(), tables: new Map() };
  }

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
        if (node.operator === ts.SyntaxKind.MinusToken && this.distilled) {
          return {
            e: 'block', op: 'operator_subtract', fields: {},
            inputs: { NUM1: { e: 'num', v: '0' }, NUM2: this.expr(node.operand) },
          };
        }
        if (node.operator === ts.SyntaxKind.ExclamationToken) {
          return { e: 'block', op: 'operator_not', fields: {}, inputs: { OPERAND: this.expr(node.operand) } };
        }
        return this.err('prefixunary ' + ts.SyntaxKind[node.operator]);
      }
      case ts.SyntaxKind.TrueKeyword: return { e: 'bool', v: true };
      case ts.SyntaxKind.FalseKeyword: return { e: 'bool', v: false };
      case ts.SyntaxKind.Identifier: {
        // ローカル関数の実引数置換 (最優先)
        for (let i = this.substStack.length - 1; i >= 0; i--) {
          if (this.substStack[i].has(node.text)) {
            return JSON.parse(JSON.stringify(this.substStack[i].get(node.text)));
          }
        }
        // for-of 展開のインライン束縛
        const inl = this.envLookup('inline', node.text);
        if (inl !== undefined) return JSON.parse(JSON.stringify(inl));
        // ローカル変数
        if (this.envHasLocal(node.text)) {
          const sv = this.scratchVar(node.text);
          return { e: 'var', name: sv.name, id: sv.id };
        }
        // 回数束縛を値として読む場合は値側 (floor 込み) をインラインする
        const countEntry = this.envLookup('counts', node.text);
        if (countEntry) return this.expr(countEntry.value);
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
      case ts.SyntaxKind.ElementAccessExpression: {
        // ローカル表 / モジュール表の要素参照
        const table = ts.isIdentifier(node.expression) ? this.resolveTable(node.expression) : undefined;
        const arg = node.argumentExpression;
        if (table !== undefined && !Array.isArray(table) && typeof table === 'object' && table !== null &&
            (ts.isStringLiteral(arg) || ts.isNumericLiteral(arg))) {
          const v = table[arg.text];
          if (v !== undefined) return this.valueCanon(v);
        }
        if (table !== undefined && !Array.isArray(table) && typeof table === 'object' && table !== null &&
            ts.isIdentifier(node.expression)) {
          // 動的キー: キー/値リスト (初期値付き) の itemNum -> item で引く
          const [keysList, valsList] = this.tableRecordLists(node.expression.text, table);
          return {
            e: 'block', op: 'data_itemoflist',
            fields: { LIST: [valsList.name, valsList.id] },
            inputs: {
              INDEX: {
                e: 'block', op: 'data_itemnumoflist',
                fields: { LIST: [keysList.name, keysList.id] },
                inputs: { ITEM: this.expr(arg) },
              },
            },
          };
        }
        if (Array.isArray(table)) {
          if (ts.isNumericLiteral(arg)) {
            const v = table[Number(arg.text)];
            if (v !== undefined) return this.valueCanon(v);
          }
          // 動的インデックス: 表を初期値付き Scratch リストとして実体化する (0始まり -> +1)
          const listName = ts.isIdentifier(node.expression) ? node.expression.text : null;
          if (listName) {
            const ll = this.tableList(listName, table);
            return {
              e: 'block', op: 'data_itemoflist',
              fields: { LIST: [ll.name, ll.id] },
              inputs: {
                INDEX: {
                  e: 'block', op: 'operator_add', fields: {},
                  inputs: { NUM1: this.expr(arg), NUM2: { e: 'num', v: '1' } },
                },
              },
            };
          }
        }
        return this.err('element access: ' + node.getText(this.sf).slice(0, 50));
      }
      case ts.SyntaxKind.ConditionalExpression: {
        return this.err('conditional expression (statement-level handling required)');
      }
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
      // 蒸留で追加された作業用フィールド (Combat rating の bestValue 等) は変数化する
      if (this.distilled && this.declaredFields.has(name)) {
        const sv = this.scratchVar(name);
        return { e: 'var', name: sv.name, id: sv.id };
      }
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
    // rt 別名 .warpActive (yield 条件以外では使われない)
    if (ts.isIdentifier(obj)) {
      const t = this.envLookup('tables', obj.text);
      if (t && t.rtAlias && name === 'warpActive') return { e: 'bool', v: true };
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
    if (ts.isIdentifier(node)) {
      const t = this.envLookup('tables', node.text);
      if (t && t.list) return t.list;
      return null;
    }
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
      if (v) return { e: 'var', name: v.name, id: v.id };
      if (this.distilled && this.declaredFields.has(name)) {
        const sv = this.scratchVar(name);
        return { e: 'var', name: sv.name, id: sv.id };
      }
      return null;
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
      // 蒸留のローカル関数 (単一式) のインライン展開
      const func = this.envLookup('funcs', w);
      if (func && func.single) {
        const subst = new Map();
        func.params.forEach((p, idx) => {
          subst.set(p, node.arguments[idx] ? this.expr(node.arguments[idx]) : { e: 'num', v: '0' });
        });
        this.substStack.push(subst);
        try {
          return this.expr(func.single);
        } finally {
          this.substStack.pop();
        }
      }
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
      if (ts.isIdentifier(obj) && obj.text === 'Math' && name === 'floor') {
        return { e: 'block', op: 'operator_mathop', fields: { OPERATOR: 'floor' }, inputs: { NUM: this.expr(node.arguments[0]) } };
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
        // 蒸留では toLowerCase を省いた S("...").includes(S(x)) もある (Scratch の contains は大小無区別)
        if (this.distilled && inner && inner.e !== '__error') {
          return { e: 'block', op: 'operator_contains', fields: {}, inputs: { STRING1: inner, STRING2: arg } };
        }
        return this.err('includes without toLowerCase pattern');
      }
      if (name === 'toLowerCase') {
        // S(x).toLowerCase() 単体は x の文字列化。contains の左辺として使う場合は目印を残す
        if (this.isWrapperCall(obj, 'S')) {
          return { e: 'block', op: 'operator_contains_partial', fields: {}, inputs: { STRING1: this.expr(obj.arguments[0]) } };
        }
        // 蒸留では素のローカル変数にも toLowerCase が付く (type.toLowerCase().includes(..))
        if (this.distilled) {
          return { e: 'block', op: 'operator_contains_partial', fields: {}, inputs: { STRING1: this.expr(obj) } };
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
    if (op === ts.SyntaxKind.LessThanToken) {
      return { e: 'block', op: 'operator_lt', fields: {}, inputs: { OPERAND1: this.expr(L), OPERAND2: this.expr(R) } };
    }
    if (op === ts.SyntaxKind.GreaterThanToken) {
      return { e: 'block', op: 'operator_gt', fields: {}, inputs: { OPERAND1: this.expr(L), OPERAND2: this.expr(R) } };
    }
    if (op === ts.SyntaxKind.LessThanEqualsToken) {
      return { e: 'block', op: 'operator_not', fields: {}, inputs: { OPERAND: { e: 'block', op: 'operator_gt', fields: {}, inputs: { OPERAND1: this.expr(L), OPERAND2: this.expr(R) } } } };
    }
    if (op === ts.SyntaxKind.GreaterThanEqualsToken) {
      return { e: 'block', op: 'operator_not', fields: {}, inputs: { OPERAND: { e: 'block', op: 'operator_lt', fields: {}, inputs: { OPERAND1: this.expr(L), OPERAND2: this.expr(R) } } } };
    }
    if (op === ts.SyntaxKind.EqualsEqualsToken || op === ts.SyntaxKind.EqualsEqualsEqualsToken) {
      return { e: 'block', op: 'operator_equals', fields: {}, inputs: { OPERAND1: this.expr(L), OPERAND2: this.expr(R) } };
    }
    if (op === ts.SyntaxKind.ExclamationEqualsToken || op === ts.SyntaxKind.ExclamationEqualsEqualsToken) {
      return { e: 'block', op: 'operator_not', fields: {}, inputs: { OPERAND: { e: 'block', op: 'operator_equals', fields: {}, inputs: { OPERAND1: this.expr(L), OPERAND2: this.expr(R) } } } };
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
    this.envStack.push(this.newEnvFrame());
    try {
      return this.stmtListInner(blockNode);
    } finally {
      this.envStack.pop();
    }
  }

  stmtListInner(blockNode) {
    const out = [];
    const stmts = blockNode.statements;
    for (let i = 0; i < stmts.length; i++) {
      const st = stmts[i];
      out.push(...this.drainComments(st.getStart(this.sf)));
      // Stage D: 蒸留構文 (ローカル変数 / 一般化 for / for-of / 分割代入) の横取り
      if (this.distilled) {
        const consumed = this.distilledStmt(stmts, i, out);
        if (consumed > 0) { i += consumed - 1; continue; }
      }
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

  // Math.max(0, Math.floor(N(x))) / Math.floor(N(x)) の回数イディオムを剥がす
  unwrapCount(node) {
    let n = node;
    let sawMath = false;
    for (let guard = 0; guard < 6; guard++) {
      if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) &&
          ts.isIdentifier(n.expression.expression) && n.expression.expression.text === 'Math') {
        if (n.expression.name.text === 'max' && n.arguments.length === 2) { n = n.arguments[1]; sawMath = true; continue; }
        if (n.expression.name.text === 'floor' && n.arguments.length === 1) { n = n.arguments[0]; sawMath = true; continue; }
        return null;
      }
      if (sawMath && this.isWrapperCall(n, 'N')) { n = n.arguments[0]; continue; }
      break;
    }
    return sawMath && n !== node ? n : null;
  }

  // 回数イディオムの「値」側: Math.max(0, ·) だけを剥がす (floor は値の一部として残す)
  countValueNode(init) {
    let n = init;
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) &&
        ts.isIdentifier(n.expression.expression) && n.expression.expression.text === 'Math' &&
        n.expression.name.text === 'max' && n.arguments.length === 2 &&
        ts.isNumericLiteral(n.arguments[0]) && Number(n.arguments[0].text) === 0) {
      n = n.arguments[1];
    }
    return n;
  }

  // 識別子 name が本体 AST 内で読まれるか (プロパティ名・束縛位置は除く簡易判定)
  usesIdent(node, name) {
    let found = false;
    const walk = (n) => {
      if (found || !n) return;
      if (ts.isPropertyAccessExpression(n)) {
        walk(n.expression);
        return;
      }
      if (ts.isIdentifier(n)) {
        if (n.text === name) found = true;
        return;
      }
      n.forEachChild(walk);
    };
    walk(node);
    return found;
  }

  // ローカル関数の呼び出しをインライン展開し、要素の正規形配列を返す
  inlineFuncElems(callNode, func) {
    const subst = new Map();
    func.params.forEach((p, idx) => {
      subst.set(p, callNode.arguments[idx] ? this.expr(callNode.arguments[idx]) : { e: 'num', v: '0' });
    });
    this.substStack.push(subst);
    try {
      return func.elems.map(e => this.expr(e));
    } finally {
      this.substStack.pop();
    }
  }

  // 分割代入 (const [a, b] = f(...) / [a, b] = cond ? f(..) : f(..)) を setvar 列へ
  emitBinds(names, initNode) {
    const frame = this.envStack[this.envStack.length - 1];
    for (const n of names) { frame.locals.add(n); this.scratchVar(n); }
    const setChain = (elems) => names.map((n, idx) => {
      const sv = this.scratchVar(n);
      return {
        s: 'block', op: 'data_setvariableto',
        fields: { VARIABLE: [sv.name, sv.id] },
        inputs: { VALUE: elems[idx] || { e: 'num', v: '0' } }, body: [], body2: [],
      };
    });
    const funcCallElems = (node) => {
      if (!ts.isCallExpression(node) || !ts.isIdentifier(node.expression)) return null;
      const func = this.envLookup('funcs', node.expression.text);
      if (!func) return null;
      return this.inlineFuncElems(node, func);
    };
    const direct = funcCallElems(initNode);
    if (direct) return setChain(direct);
    if (ts.isConditionalExpression(initNode)) {
      const a = funcCallElems(initNode.whenTrue);
      const b = funcCallElems(initNode.whenFalse);
      if (a && b) {
        return [{
          s: 'block', op: 'control_if_else', fields: {},
          inputs: { CONDITION: this.expr(initNode.condition ?? initNode.expression) },
          body: setChain(a), body2: setChain(b),
        }];
      }
    }
    if (ts.isArrayLiteralExpression(initNode)) {
      return setChain(initNode.elements.map(e => this.expr(e)));
    }
    this.errors.push('emitBinds: unsupported init ' + initNode.getText(this.sf).slice(0, 60));
    return [];
  }

  // 式位置にある最初の三項演算子を探す (アロー関数の中は除く)
  findConditional(node) {
    let found = null;
    const walk = (n) => {
      if (found || !n) return;
      if (ts.isConditionalExpression(n)) { found = n; return; }
      if (ts.isArrowFunction(n) || ts.isFunctionExpression(n)) return;
      n.forEachChild(walk);
    };
    walk(node);
    return found;
  }

  // 文のテキスト上で三項演算子を片方の分岐に置換し、文として再パースする
  substituteBranch(stmtNode, condNode, branchNode) {
    const stmtText = stmtNode.getText(this.sf);
    const condText = condNode.getText(this.sf);
    const branchText = branchNode.getText(this.sf);
    const idx = stmtText.indexOf(condText);
    if (idx < 0) return null;
    const newText = stmtText.slice(0, idx) + branchText + stmtText.slice(idx + condText.length);
    const wrapped = ts.createSourceFile('subst.ts', 'function* __f() {\n' + newText + '\n}', ts.ScriptTarget.Latest, true);
    const fn = wrapped.statements[0];
    return fn && fn.body ? (fn.body.statements[0] || null) : null;
  }

  // 1 文だけを変換する (三項展開の分岐側で使う)
  convertStmtNode(node) {
    const out = [];
    if (!node) return out;
    const consumed = this.distilledStmt([node], 0, out);
    if (consumed > 0) return out;
    const converted = this.stmt(node);
    if (converted === 'SKIP' || !converted) return out;
    if (Array.isArray(converted)) out.push(...converted);
    else out.push(converted);
    return out;
  }

  // 蒸留構文の横取り。処理したら消費した文の数を返す (0 = 未処理)
  distilledStmt(stmts, i, out) {
    const st = stmts[i];
    const frame = this.envStack[this.envStack.length - 1];
    // if (!this.rt.warpActive) yield; はループ反復の譲りマーカーとして落とす
    if (ts.isIfStatement(st) && !st.elseStatement) {
      const condText = (st.expression ?? st.condition).getText(this.sf).replace(/\s+/g, '');
      if (condText === '!this.rt.warpActive') return 1;
      const am = condText.match(/^!(\w+)\.warpActive$/);
      if (am) {
        const t = this.envLookup('tables', am[1]);
        if (t && t.rtAlias) return 1;
      }
    }
    // 三項演算子を含む文は if_else に展開する (分岐側は置換した文を再帰変換)
    if (ts.isExpressionStatement(st) || ts.isVariableStatement(st)) {
      const condNode = this.findConditional(st);
      if (condNode) {
        const thenStmts = this.convertStmtNode(this.substituteBranch(st, condNode, condNode.whenTrue));
        const elseStmts = this.convertStmtNode(this.substituteBranch(st, condNode, condNode.whenFalse));
        out.push({
          s: 'block', op: 'control_if_else', fields: {},
          inputs: { CONDITION: this.expr(condNode.condition ?? condNode.expression) },
          body: thenStmts, body2: elseStmts,
        });
        return 1;
      }
    }
    // 変数宣言
    if (ts.isVariableStatement(st)) {
      for (const decl of st.declarationList.declarations) {
        const init = decl.initializer;
        // const [a, b] = ...
        if (ts.isArrayBindingPattern(decl.name)) {
          const names = decl.name.elements.map(e => e.name.text);
          if (init) out.push(...this.emitBinds(names, init));
          else for (const n of names) { frame.locals.add(n); this.scratchVar(n); }
          continue;
        }
        if (!ts.isIdentifier(decl.name)) continue;
        const name = decl.name.text;
        if (!init) { frame.locals.add(name); this.scratchVar(name); continue; }
        // function*() {...}.bind(this) 形は中身の関数を取り出す
        let initFn = init;
        const init0 = init;
        if (ts.isCallExpression(init) && ts.isPropertyAccessExpression(init.expression) &&
            init.expression.name.text === 'bind' &&
            (ts.isFunctionExpression(init.expression.expression) || ts.isArrowFunction(init.expression.expression))) {
          initFn = init.expression.expression;
        }
        // ローカル関数 (const f = (params) => [...] / => 式 / function*() {})
        if (ts.isArrowFunction(initFn) || ts.isFunctionExpression(initFn)) {
          const params = initFn.parameters.map(p => p.name.text);
          if (ts.isArrayLiteralExpression(initFn.body)) {
            frame.funcs.set(name, { params, elems: [...initFn.body.elements] });
          } else if (!ts.isBlock(initFn.body)) {
            frame.funcs.set(name, { params, single: initFn.body });
          } else {
            const rets = initFn.body.statements.filter(s => ts.isReturnStatement(s) && s.expression);
            if (rets.length === 1 && initFn.body.statements[initFn.body.statements.length - 1] === rets[0]) {
              if (ts.isArrayLiteralExpression(rets[0].expression)) {
                frame.funcs.set(name, { params, elems: [...rets[0].expression.elements] });
              } else {
                frame.funcs.set(name, { params, single: rets[0].expression });
              }
            } else if (rets.length === 0) {
              // 文の列だけのローカル関数 (Create の addRecord 等): 呼び出し文で展開する
              frame.funcs.set(name, { params, stmtBody: initFn.body });
            }
          }
          continue;
        }
        // 回数イディオム
        const inner = this.unwrapCount(init);
        if (inner) { frame.counts.set(name, { times: inner, value: this.countValueNode(init) }); continue; }
        // const rt = this.rt の別名 (ID_check の rollId 等が rt.warpActive で参照する)
        if (ts.isPropertyAccessExpression(init) && ts.isThis(init.expression) && init.name.text === 'rt') {
          frame.tables.set(name, { rtAlias: true });
          continue;
        }
        // 表データ (配列 / オブジェクト / テーブル参照) は for-of 解決用に保持
        const tableVal = this.resolveTable(init);
        if (tableVal !== undefined) { frame.tables.set(name, { value: tableVal }); continue; }
        // リスト別名
        const lr = this.listRefOf(init);
        if (lr) { frame.tables.set(name, { list: lr }); continue; }
        // 通常のローカル変数
        frame.locals.add(name);
        const sv = this.scratchVar(name);
        out.push({
          s: 'block', op: 'data_setvariableto',
          fields: { VARIABLE: [sv.name, sv.id] },
          inputs: { VALUE: this.expr(init) }, body: [], body2: [],
        });
      }
      return 1;
    }
    // for
    if (ts.isForStatement(st)) {
      const before = out.length;
      const converted = this.distilledFor(st, out);
      if (converted) { out.push(...converted); return 1; }
      if (out.length > before) return 1; // 初期化子の宣言だけ処理した場合
      return 0;
    }
    // for-of
    if (ts.isForOfStatement(st)) {
      const converted = this.distilledForOf(st);
      if (converted) { out.push(...converted); return 1; }
      return 0;
    }
    // 文本体ローカル関数の呼び出し文 (yield* 含む) は本体をインライン展開する
    if (ts.isExpressionStatement(st)) {
      let callNode = null;
      if (ts.isCallExpression(st.expression)) callNode = st.expression;
      else if (st.expression.kind === ts.SyntaxKind.YieldExpression && ts.isCallExpression(st.expression.expression)) {
        callNode = st.expression.expression;
      }
      if (callNode && ts.isIdentifier(callNode.expression)) {
        const func = this.envLookup('funcs', callNode.expression.text);
        if (func && func.stmtBody) {
          const subst = new Map();
          func.params.forEach((p, idx) => {
            subst.set(p, callNode.arguments[idx] ? this.expr(callNode.arguments[idx]) : { e: 'num', v: '0' });
          });
          this.substStack.push(subst);
          try {
            out.push(...this.stmtList(func.stmtBody));
          } finally {
            this.substStack.pop();
          }
          return 1;
        }
      }
    }
    // ローカルへの代入 / 分割代入 (式文)
    if (ts.isExpressionStatement(st) && ts.isBinaryExpression(st.expression) &&
        st.expression.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
      const { left, right } = st.expression;
      if (ts.isArrayLiteralExpression(left)) {
        const names = left.elements.map(e => (ts.isIdentifier(e) ? e.text : null));
        if (names.every(n => n)) { out.push(...this.emitBinds(names, right)); return 1; }
      }
      if (ts.isIdentifier(left) && this.envHasLocal(left.text)) {
        const sv = this.scratchVar(left.text);
        out.push({
          s: 'block', op: 'data_setvariableto',
          fields: { VARIABLE: [sv.name, sv.id] },
          inputs: { VALUE: this.expr(right) }, body: [], body2: [],
        });
        return 1;
      }
    }
    return 0;
  }

  // 表参照 (識別子 / 要素アクセス / ?? フォールバック) を評価済み値へ解決する
  resolveTable(node) {
    if (ts.isIdentifier(node)) {
      if (this.moduleTables.has(node.text)) return this.moduleTables.get(node.text);
      const t = this.envLookup('tables', node.text);
      if (t && t.value !== undefined) return t.value;
      return undefined;
    }
    // スカラーリテラルは表ではない (let placed = "0" 等を誤認しない)
    if (ts.isArrayLiteralExpression(node) || ts.isObjectLiteralExpression(node)) {
      return this.literalValue(node);
    }
    return undefined;
  }

  // 一般化 for: (let x = init; x <op> bound; x++ / x += k) { ... }
  distilledFor(st, out = []) {
    const frame = this.envStack[this.envStack.length - 1];
    const init = st.initializer;
    let counter = null, initNode = null;
    if (init && ts.isVariableDeclarationList(init) && init.declarations.length >= 1) {
      // 条件が参照する宣言をカウンタとし、それ以外 (回数イディオム等) は先に登録する
      const condLeft = st.condition && ts.isBinaryExpression(st.condition) && ts.isIdentifier(st.condition.left)
        ? st.condition.left.text : null;
      let counterDecl = null;
      for (const d of init.declarations) {
        if (!ts.isIdentifier(d.name)) continue;
        if (d.name.text === condLeft) { counterDecl = d; continue; }
        if (d.initializer) {
          const inner = this.unwrapCount(d.initializer);
          if (inner) { frame.counts.set(d.name.text, { times: inner, value: this.countValueNode(d.initializer) }); continue; }
          frame.locals.add(d.name.text);
          this.scratchVar(d.name.text);
          out.push({
            s: 'block', op: 'data_setvariableto',
            fields: { VARIABLE: [this.scratchVar(d.name.text).name, this.scratchVar(d.name.text).id] },
            inputs: { VALUE: this.expr(d.initializer) }, body: [], body2: [],
          });
        } else {
          frame.locals.add(d.name.text);
          this.scratchVar(d.name.text);
        }
      }
      if (!counterDecl && init.declarations.length === 1) counterDecl = init.declarations[0];
      if (!counterDecl || !ts.isIdentifier(counterDecl.name)) return null;
      counter = counterDecl.name.text;
      initNode = counterDecl.initializer || null;
    } else if (init && ts.isBinaryExpression(init) && ts.isIdentifier(init.left)) {
      counter = init.left.text;
      initNode = init.right;
    } else {
      return null;
    }
    const cond = st.condition;
    if (!cond || !ts.isBinaryExpression(cond) || !ts.isIdentifier(cond.left) || cond.left.text !== counter) return null;
    const op = cond.operatorToken.kind;
    if (![ts.SyntaxKind.LessThanToken, ts.SyntaxKind.LessThanEqualsToken,
          ts.SyntaxKind.GreaterThanToken, ts.SyntaxKind.GreaterThanEqualsToken].includes(op)) return null;
    let step = 1;
    const inc = st.incrementor;
    if (inc && ts.isPostfixUnaryExpression(inc)) step = 1;
    else if (inc && ts.isPrefixUnaryExpression(inc)) step = 1;
    else if (inc && ts.isBinaryExpression(inc) && inc.operatorToken.kind === ts.SyntaxKind.PlusEqualsToken) {
      const v = this.literalValue(inc.right);
      if (typeof v !== 'number') return null;
      step = v;
    } else if (inc) return null;
    if (!ts.isBlock(st.statement)) return null;
    const boundNode = cond.right;
    const counterUsed = this.usesIdent(st.statement, counter);
    const initIsZero = initNode !== null && ts.isNumericLiteral(initNode) && Number(initNode.text) === 0;
    // 単純形: 初期値 0・< 比較・カウンタ未使用 -> control_repeat
    if (initIsZero && op === ts.SyntaxKind.LessThanToken && !counterUsed) {
      let times;
      const countEntry = ts.isIdentifier(boundNode) ? this.envLookup('counts', boundNode.text) : undefined;
      const countNode = countEntry ? countEntry.times : undefined;
      if (countNode !== undefined) {
        times = this.expr(countNode);
      } else {
        times = this.expr(boundNode);
      }
      return [{
        s: 'block', op: 'control_repeat', fields: {},
        inputs: { TIMES: times },
        body: this.loopBodyStmts(st.statement), body2: [],
      }];
    }
    // 変数形: set + repeat_until(否定条件) { 本体; change }
    frame.locals.add(counter);
    const sv = this.scratchVar(counter);
    const varCanon = { e: 'var', name: sv.name, id: sv.id };
    const boundEntry = ts.isIdentifier(boundNode) ? this.envLookup('counts', boundNode.text) : undefined;
    const bound = boundEntry ? this.expr(boundEntry.value) : this.expr(boundNode);
    const lt = { e: 'block', op: 'operator_lt', fields: {}, inputs: { OPERAND1: varCanon, OPERAND2: bound } };
    const gt = { e: 'block', op: 'operator_gt', fields: {}, inputs: { OPERAND1: varCanon, OPERAND2: bound } };
    let untilCond;
    if (op === ts.SyntaxKind.LessThanToken) untilCond = { e: 'block', op: 'operator_not', fields: {}, inputs: { OPERAND: lt } };
    else if (op === ts.SyntaxKind.LessThanEqualsToken) untilCond = gt;
    else if (op === ts.SyntaxKind.GreaterThanToken) untilCond = { e: 'block', op: 'operator_not', fields: {}, inputs: { OPERAND: gt } };
    else untilCond = lt;
    const body = this.loopBodyStmts(st.statement);
    body.push({
      s: 'block', op: 'data_changevariableby',
      fields: { VARIABLE: [sv.name, sv.id] },
      inputs: { VALUE: { e: 'num', v: String(step) } }, body: [], body2: [],
    });
    return [
      {
        s: 'block', op: 'data_setvariableto',
        fields: { VARIABLE: [sv.name, sv.id] },
        inputs: { VALUE: initNode ? this.expr(initNode) : { e: 'num', v: '0' } }, body: [], body2: [],
      },
      {
        s: 'block', op: 'control_repeat_until', fields: {},
        inputs: { CONDITION: untilCond }, body, body2: [],
      },
    ];
  }

  // for-of の展開: 配列リテラル / 表データは直線展開、表のキー参照は if 分岐へ
  distilledForOf(st) {
    const decl = st.initializer;
    if (!decl || !ts.isVariableDeclarationList(decl) || decl.declarations.length !== 1) return null;
    const d = decl.declarations[0];
    const bodyBlock = ts.isBlock(st.statement) ? st.statement : ts.factory.createBlock([st.statement], true);
    const bindAndEmit = (elemCanon) => {
      const frame = this.newEnvFrame();
      if (ts.isIdentifier(d.name)) {
        frame.inline.set(d.name.text, elemCanon);
      } else if (ts.isArrayBindingPattern(d.name)) {
        if (elemCanon.e !== '__array') return null;
        d.name.elements.forEach((el, idx) => {
          frame.inline.set(el.name.text, elemCanon.items[idx] || { e: 'num', v: '0' });
        });
      } else return null;
      this.envStack.push(frame);
      try {
        return this.stmtList(bodyBlock);
      } finally {
        this.envStack.pop();
      }
    };
    let iterable = st.expression;
    if (ts.isParenthesizedExpression(iterable)) iterable = iterable.expression;
    // (TABLE[key] ?? []) 形
    if (ts.isBinaryExpression(iterable) && iterable.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken) {
      iterable = iterable.left;
    }
    if (ts.isParenthesizedExpression(iterable)) iterable = iterable.expression;
    // TABLE[key] 形: キーごとの if 分岐
    if (ts.isElementAccessExpression(iterable)) {
      const table = this.resolveTable(iterable.expression);
      if (table && typeof table === 'object' && !Array.isArray(table)) {
        const keyCanon = this.expr(iterable.argumentExpression);
        const out = [];
        for (const [key, arr] of Object.entries(table)) {
          if (!Array.isArray(arr)) continue;
          const inner = [];
          for (const el of arr) {
            const part = bindAndEmit(this.valueCanon(el));
            if (part === null) return null;
            inner.push(...part);
          }
          if (!inner.length) continue;
          out.push({
            s: 'block', op: 'control_if', fields: {},
            inputs: {
              CONDITION: {
                e: 'block', op: 'operator_equals', fields: {},
                inputs: { OPERAND1: keyCanon, OPERAND2: { e: 'str', v: key } },
              },
            },
            body: inner, body2: [],
          });
        }
        return out;
      }
      return null;
    }
    const table = this.resolveTable(iterable);
    if (Array.isArray(table)) {
      const out = [];
      for (const el of table) {
        const part = bindAndEmit(this.valueCanon(el));
        if (part === null) return null;
        out.push(...part);
      }
      return out;
    }
    return null;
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
      // while (!B(cond)) -> repeat_until(cond) / while (cond) -> repeat_until(not cond)
      // 生成形は常に !B(...) だが、蒸留形の素の while (cond) では否定を補わないと
      // ループ条件が反転する（ID_check の rollId で実証: 振り直しが一切走らなかった）。
      let condNode = whileCond;
      let negated = false;
      if (ts.isPrefixUnaryExpression(condNode) && condNode.operator === ts.SyntaxKind.ExclamationToken) {
        condNode = condNode.operand;
        negated = true;
      }
      const condExpr = this.expr(condNode);
      // while (B(cond)) の単独形は TurboWarp 拡張 control_while の生成形
      // (17.1 で初出)。蒸留側の複合条件 while (B(..) || B(..)) は対象外で、
      // 従来どおり repeat_until(not cond) へ戻す。
      if (!negated && ts.isCallExpression(condNode) && ts.isIdentifier(condNode.expression)
          && condNode.expression.text === 'B') {
        return {
          s: 'block', op: 'control_while', fields: {},
          inputs: { CONDITION: condExpr }, body, body2: [],
        };
      }
      return {
        s: 'block', op: 'control_repeat_until', fields: {},
        inputs: {
          CONDITION: negated ? condExpr : {
            e: 'block', op: 'operator_not', fields: {}, inputs: { OPERAND: condExpr },
          },
        }, body, body2: [],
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
      // ※ S() で包まれた + は operator_join (文字列連結) であって数値加算ではない。
      //    join を changevariableby に化けさせると連結が数値加算になり値が壊れる
      //    (Load_cloud_data のレコード再符号化で実証)。
      if (ts.isBinaryExpression(value) && value.operatorToken.kind === ts.SyntaxKind.PlusToken &&
          !this.isWrapperCall(value.left, 'S') && !this.isWrapperCall(value.right, 'S')) {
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
      if (ts.isBinaryExpression(value) && value.operatorToken.kind === ts.SyntaxKind.PlusToken &&
          !this.isWrapperCall(value.left, 'S') && !this.isWrapperCall(value.right, 'S')) {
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
    const ownerSf = methodNode.getSourceFile ? methodNode.getSourceFile() : this.sf;
    if (ownerSf && this.commentsBySf && this.commentsBySf.has(ownerSf)) {
      this.sf = ownerSf;
      this.comments = this.commentsBySf.get(ownerSf);
      this.commentIdx = 0;
      const startPos = methodNode.body ? methodNode.body.pos : methodNode.pos;
      while (this.commentIdx < this.comments.length && this.comments[this.commentIdx].pos < startPos) {
        this.commentIdx++;
      }
    }
    this.argsByIdent = new Map();
    this.envStack = [];
    this.substStack = [];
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

// 蒸留ターゲットの読み込み: ディレクトリ分割 (src/distilled/<name>/*.ts) があれば優先し、
// 無ければ単一ファイル (src/distilled/<name>.ts) を読む。
function loadDistilledSources(baseName) {
  const dirPath = path.join(ROOT, 'src', 'distilled', baseName);
  const filePath = path.join(ROOT, 'src', 'distilled', baseName + '.ts');
  const paths = [];
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    for (const f of fs.readdirSync(dirPath).sort()) {
      if (f.endsWith('.ts')) paths.push(path.join(dirPath, f));
    }
  } else if (fs.existsSync(filePath)) {
    paths.push(filePath);
  }
  return paths.map((p) => {
    let text = fs.readFileSync(p, 'utf8');
    text = text.replace(/\/\* arg (.*?) \*\/ 0/g, (m, name) => '__orphanArg(' + JSON.stringify(name) + ')');
    return ts.createSourceFile(path.basename(p), text, ts.ScriptTarget.Latest, true);
  });
}

function collectMethodNodes(sfs) {
  const list = Array.isArray(sfs) ? sfs : [sfs];
  const methodNodes = new Map();
  for (const sf of list) {
    for (const st of sf.statements) {
      if (!ts.isClassDeclaration(st)) continue;
      for (const member of st.members) {
        if (ts.isMethodDeclaration(member) && member.name) methodNodes.set(member.name.text, member);
      }
    }
  }
  return methodNodes;
}

// ---------- Stage D: 蒸留 TS の構造チェック (診断用) ----------
// 蒸留は表現を変えるため原作との構造一致は期待値ではない。変換エラーが無いことと
// 一致率の推移を見るための診断。等価性の担保は verify-distilled.sh の行動検証。
function checkDistilled(targetFilter, verbose) {
  const pj = JSON.parse(readZipEntry(path.join(ROOT, 'original', 'TACT-AIM-17.1-original.sb3'), 'project.json').toString('utf8'));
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
    const baseName = sanitizeJs(bmTarget.name);
    const sfs = loadDistilledSources(baseName);
    if (!sfs.length) continue;
    const pjTarget = pj.targets.find(t => t.name === bmTarget.name);
    const orig = new OrigTarget(pj, pjTarget, bmTarget, blockmap.globals);
    const origLists = new Map(Object.values(pjTarget.lists || {}).map(([name, values]) => [name, values]));
    const tt = new TsTarget(sfs, bmTarget, ctx, { distilled: true, origLists });
    const methodNodes = collectMethodNodes(sfs);
    let tOk = 0, tAll = 0;
    for (const m of bmTarget.methods) {
      if (m.kind === 'script' && !(m.hat || '').startsWith('event_')) {
        const skipNode = methodNodes.get(m.method);
        if (skipNode) tt.skipPast(skipNode.end);
        continue;
      }
      totalMethods++; tAll++;
      const node = methodNodes.get(m.method);
      if (!node) { failures.push(`${bmTarget.name}/${m.method}: TS method not found`); continue; }
      const origCanon = orig.methodCanon(m);
      const tsCanon = tt.methodCanon(node, m);
      const d = firstDiff(origCanon, tsCanon, 'body');
      if (d === null) { okMethods++; tOk++; }
      else failures.push(`${bmTarget.name}/${m.method}: ${d}`);
      if (tt.errors.length) {
        totalErrors += tt.errors.length;
        if (verbose) for (const e of tt.errors) failures.push(`${bmTarget.name}/${m.method}: ERR ${e}`);
        tt.errors = [];
      }
    }
    console.log(`${bmTarget.name}: ${tOk}/${tAll} methods structurally match (distilled)`);
  }
  console.log(`TOTAL (distilled): ${okMethods}/${totalMethods} methods match, ts-side errors: ${totalErrors}`);
  const show = failures.slice(0, 40);
  for (const f of show) console.log('DIFF:', f);
  if (failures.length > show.length) console.log(`... and ${failures.length - show.length} more`);
  process.exit(totalErrors === 0 ? 0 : 1);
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
  if (args.includes('--build-distilled')) {
    buildSb3(args[args.indexOf('--build-distilled') + 1], true);
    return;
  }
  if (args.includes('--check-distilled')) {
    checkDistilled(targetFilter, verbose);
    return;
  }
  if (!check) {
    console.error('使い方: --check (Stage A) / --build <out.sb3> (Stage B) / --check-distilled / --build-distilled <out.sb3> (Stage D)');
    process.exit(2);
  }
  const pj = JSON.parse(readZipEntry(path.join(ROOT, 'original', 'TACT-AIM-17.1-original.sb3'), 'project.json').toString('utf8'));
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

const MONITOR_OPS = new Set(['data_showvariable', 'data_hidevariable', 'data_showlist', 'data_hidelist']);

class Emitter {
  constructor(origBlocks, bmMethod, opts = {}) {
    this.orig = origBlocks;         // 元 target の blocks 辞書
    this.queue = [...(bmMethod.blocks || [])]; // 出現順の元ブロック ID
    this.qi = 0;
    this.out = {};                   // id -> block
    this.bmMethod = bmMethod;
    this.distilled = !!opts.distilled;
    // 蒸留モード: モニター表示ブロックと引数レポーターだけは元の ID を再利用する。
    // ただし両者を1本の出現順キューで混ぜると、蒸留側で文を削除・挿入したときに
    // 対応がずれて、レポーターが文の位置に落ちたり演算子の入力に表示ブロックが
    // 入ったりする（TurboWarp が "Unknown stacked block: argument_reporter_*"
    // で停止する実害あり）。モニターは出現順、レポーターは引数名で引く。
    this.specialQueue = this.distilled
      ? this.queue.filter(id => {
          const b = origBlocks[id];
          return b && MONITOR_OPS.has(b.opcode);
        })
      : [];
    this.reporterQueue = this.distilled
      ? this.queue.filter(id => {
          const b = origBlocks[id];
          return b && String(b.opcode).startsWith('argument_reporter');
        })
      : [];
    this.si = 0;
  }

  // 引数レポーターは引数名（fields.VALUE）で対応する元ブロックを引く。
  // 名前が見つからなければ残りの先頭、それも無ければ新規 ID。
  takeReporterId(argName) {
    const idx = this.reporterQueue.findIndex(id => {
      const b = this.orig[id];
      return b && Array.isArray(b.fields && b.fields.VALUE) && b.fields.VALUE[0] === argName;
    });
    if (idx >= 0) { this.qi++; return this.reporterQueue.splice(idx, 1)[0]; }
    if (this.reporterQueue.length) { this.qi++; return this.reporterQueue.shift(); }
    return freshId();
  }

  takeId() {
    if (this.distilled) return freshId();
    if (this.qi < this.queue.length) return this.queue[this.qi++];
    return freshId();
  }

  takeSpecialId() {
    if (this.si < this.specialQueue.length) { this.qi++; return this.specialQueue[this.si++]; }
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
      case 'bool':
        // 真偽値リテラルは (1 = 1) / (1 = 0) のレポーターで表す
        return this.emitInput({
          e: 'block', op: 'operator_equals', fields: {},
          inputs: { OPERAND1: { e: 'num', v: '1' }, OPERAND2: { e: 'num', v: node.v ? '1' : '0' } },
        }, parentId, parentOp, inputName);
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
        const id = this.distilled && node.op === '__orphan_arg' ? this.takeReporterId(node.fields && node.fields.VALUE) : this.takeId();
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
    const id = this.distilled && node.s === 'monitor' ? this.takeSpecialId() : this.takeId();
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
function buildSb3(outPath, distilledMode = false) {
  const sb3Path = path.join(ROOT, 'original', 'TACT-AIM-17.1-original.sb3');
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
    const baseName = sanitizeJs(bmTarget.name);
    const fname = baseName + '.ts';
    const distilledSfs = distilledMode ? loadDistilledSources(baseName) : [];
    const useDistilled = distilledMode && distilledSfs.length > 0;
    let sfs;
    if (useDistilled) {
      sfs = distilledSfs;
    } else {
      let text = fs.readFileSync(path.join(ROOT, 'src', 'generated', fname), 'utf8');
      text = text.replace(/\/\* arg (.*?) \*\/ 0/g, (m, name) => '__orphanArg(' + JSON.stringify(name) + ')');
      sfs = [ts.createSourceFile(fname, text, ts.ScriptTarget.Latest, true)];
    }
    const origLists = new Map(Object.values(pjTarget.lists || {}).map(([name, values]) => [name, values]));
    const tt = new TsTarget(sfs, bmTarget, ctx, { distilled: useDistilled, origLists });
    const methodNodes = collectMethodNodes(sfs);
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
      const emitter = new Emitter(pjTarget.blocks, m, { distilled: useDistilled });
      const firstId = emitter.emitStmtList(tsCanon, anchorId);
      if (!useDistilled && emitter.qi !== (m.blocks || []).length) {
        throw new Error(`${bmTarget.name}/${m.method}: ID consumption ${emitter.qi} != blockmap ${m.blocks.length}`);
      }
      for (const id of m.blocks) delete newBlocks[id];
      Object.assign(newBlocks, emitter.out);
      newBlocks[anchorId] = { ...newBlocks[anchorId], next: firstId };
      totalEmitted += Object.keys(emitter.out).length;
      totalReused += emitter.qi;
    }
    pjTarget.blocks = newBlocks;
    // 蒸留のローカル変数ぶんを Scratch 変数として追加する
    if (useDistilled && tt.localVars.size) {
      pjTarget.variables = pjTarget.variables || {};
      for (const lv of tt.localVars.values()) {
        pjTarget.variables[lv.id] = [lv.name, 0];
      }
      console.log(`${bmTarget.name}: added ${tt.localVars.size} local variables`);
    }
    // 動的参照される表は初期値付きリストとして追加する
    if (useDistilled && tt.localLists && tt.localLists.size) {
      pjTarget.lists = pjTarget.lists || {};
      for (const ll of tt.localLists.values()) {
        pjTarget.lists[ll.id] = [ll.name, [...ll.values]];
      }
      console.log(`${bmTarget.name}: added ${tt.localLists.size} table lists`);
    }
    console.log(`${bmTarget.name}: blocks now ${Object.keys(newBlocks).length}`);
  }
  const entries = readAllZipEntries(sb3Path);
  const pjJson = Buffer.from(JSON.stringify(pj), 'utf8');
  const outEntries = entries.map(e => e.name === 'project.json' ? { name: e.name, data: pjJson } : e);
  writeZip(outPath, outEntries);
  console.log(`wrote ${outPath}: emitted ${totalEmitted} blocks, reused IDs ${totalReused}`);
}

main();
