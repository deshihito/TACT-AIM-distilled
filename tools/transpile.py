#!/usr/bin/env python3
"""sb3 -> TypeScript トランスパイラ (TACT-AIM-distilled Phase 1)

original/TACT-AIM-17.1-original.sb3 の project.json を読み、
src/generated/ にターゲットごとの TS クラスと project.ts を生成する。

方針:
- 未対応 opcode は黙って捨てず rt.unimplemented() の呼び出しとして残し、
  docs/COVERAGE.md に件数を記録する。
- 変数アクセスは this.<name>（ローカル）/ G.<name>（ステージ）/ G.cloudGet/Set（クラウド）。
- スクリプトとカスタムブロックは generator 関数になり、非 warp のループ境界で yield する。
"""
import json
import re
import sys
import zipfile
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SB3 = ROOT / "original" / "TACT-AIM-17.1-original.sb3"
GEN = ROOT / "src" / "generated"
DOCS = ROOT / "docs"

coverage = Counter()       # opcode -> total
stubbed = Counter()        # opcode -> stubbed count
effect_hist = Counter()    # looks_seteffectto の EFFECT 値
notes = []

RESERVED = {
    "break", "case", "catch", "class", "const", "continue", "debugger", "default",
    "delete", "do", "else", "enum", "export", "extends", "false", "finally", "for",
    "function", "if", "import", "in", "instanceof", "new", "null", "return", "super",
    "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while",
    "with", "yield", "let", "static", "await", "implements", "package", "protected",
    "interface", "private", "public", "abstract", "boolean", "byte", "char", "double",
    "final", "float", "goto", "int", "long", "native", "short", "synchronized",
    "transient", "volatile", "constructor", "name", "length",
}
BASE_MEMBERS = {
    "rt", "x", "y", "direction", "size", "visible", "rotationStyle", "costumeIndex",
    "costumes", "costumeImages", "sounds", "effects", "pen", "penDown", "penUp",
    "setX", "setY", "changeXBy", "changeYBy", "gotoXY", "moveSteps", "pointInDirection",
    "turnRight", "turnLeft", "distanceToMouse", "switchCostume", "nextCostume",
    "costumeNumberName", "setEffect", "changeEffect", "clearEffects", "draw",
    "setPenColor", "setPenParam", "changePenParam", "setPenSize", "changePenSize",
    "stamp", "loadCostumeImages", "registerHats",
}


def sanitize(name: str, used: set, prefix_on_base: bool = True) -> str:
    s = re.sub(r"[^\w]", "_", str(name), flags=re.UNICODE)
    s = s.strip("_") or "v"
    if s[0].isdigit():
        s = "_" + s
    base = s
    if base in RESERVED or (prefix_on_base and base in BASE_MEMBERS):
        base = "v_" + base
    cand = base
    i = 2
    while cand in used:
        cand = f"{base}_{i}"
        i += 1
    used.add(cand)
    return cand


def ts_literal(v) -> str:
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, (int, float)):
        return repr(v)
    if isinstance(v, str):
        return json.dumps(v, ensure_ascii=False)
    if isinstance(v, list):
        return "[" + ", ".join(ts_literal(x) for x in v) + "]"
    return "0"


class VarInfo:
    def __init__(self, name, vid, scope, is_cloud=False):
        self.name = name
        self.id = vid
        self.scope = scope  # 'global' or target name
        self.is_cloud = is_cloud
        self.ident = None


class ListInfo:
    def __init__(self, name, lid, scope):
        self.name = name
        self.id = lid
        self.scope = scope
        self.ident = None


class ProcInfo:
    def __init__(self, proccode, method, arg_ids, arg_names, arg_idents, warp):
        self.proccode = proccode
        self.method = method
        self.arg_ids = arg_ids
        self.arg_names = arg_names
        self.arg_idents = arg_idents  # arg id -> ident
        self.warp = warp


class Project:
    def __init__(self, pj):
        self.pj = pj
        self.targets = pj["targets"]
        self.vars_by_id = {}
        self.lists_by_id = {}
        self.broadcasts = {}  # id -> name
        stage = next(t for t in self.targets if t.get("isStage"))
        for t in self.targets:
            scope = "global" if t.get("isStage") else t["name"]
            for vid, v in t.get("variables", {}).items():
                is_cloud = len(v) > 2 and v[2] is True
                self.vars_by_id[vid] = VarInfo(v[0], vid, scope, is_cloud)
            for lid, v in t.get("lists", {}).items():
                self.lists_by_id[lid] = ListInfo(v[0], lid, scope)
            for bid, name in t.get("broadcasts", {}).items():
                self.broadcasts[bid] = name
        # グローバル変数/リストの識別子を先に確定（変数とリストで used を共有して衝突回避）
        self.global_var_idents = {}
        self.global_list_idents = {}
        used = set()
        for vid, info in self.vars_by_id.items():
            if info.scope == "global" and not info.is_cloud:
                info.ident = sanitize(info.name, used, prefix_on_base=False)
                self.global_var_idents[vid] = info.ident
        for lid, info in self.lists_by_id.items():
            if info.scope == "global":
                info.ident = sanitize(info.name, used, prefix_on_base=False)
                self.global_list_idents[lid] = info.ident


MENU_OPCODES = {
    "pen_menu_colorParam", "looks_costume", "sound_sounds_menu",
    "sensing_keyoptions", "sensing_distancetomenu", "motion_pointtowards_menu",
    "sensing_of_object_menu", "event_broadcast_menu", "looks_backdrops",
    "motion_glideto_menu", "sound_volume", "music_menu_DRUM",
}


class TargetTranspiler:
    def __init__(self, proj: Project, target):
        self.proj = proj
        self.t = target
        self.blocks = target.get("blocks", {})
        self.is_stage = bool(target.get("isStage"))
        self.name = target["name"]
        # ローカル変数/リストの識別子（変数とリストは別名前空間だが TS では衝突するため共有の used で一意化）
        self.local_var_idents = {}
        self.local_list_idents = {}
        used = set()
        if not self.is_stage:
            for vid, v in target.get("variables", {}).items():
                info = proj.vars_by_id[vid]
                info.ident = sanitize(info.name, used)
                self.local_var_idents[vid] = info.ident
            for lid, v in target.get("lists", {}).items():
                info = proj.lists_by_id[lid]
                info.ident = sanitize(info.name, used)
                self.local_list_idents[lid] = info.ident
        self.used_members = used
        # 手順（カスタムブロック）の収集
        self.procs = {}  # proccode -> ProcInfo
        self.proc_defs = []  # (definition block id, ProcInfo)
        used_methods = set(self.used_members) | set(BASE_MEMBERS)
        for bid, b in self.blocks.items():
            if isinstance(b, dict) and b.get("opcode") == "procedures_definition":
                proto_id = b["inputs"]["custom_block"][1]
                proto = self.blocks[proto_id]
                mut = proto.get("mutation", {})
                proccode = mut.get("proccode", "")
                try:
                    arg_ids = json.loads(mut.get("argumentids", "[]"))
                    arg_names = json.loads(mut.get("argumentnames", "[]"))
                except Exception:
                    arg_ids, arg_names = [], []
                warp = mut.get("warp") == "true"
                base_name = re.sub(r"%[sb]", "", proccode).strip()
                method = sanitize(base_name, used_methods, prefix_on_base=False)
                arg_used = set()
                arg_idents = {}
                for aid, aname in zip(arg_ids, arg_names):
                    arg_idents[aid] = sanitize(aname, arg_used, prefix_on_base=False)
                info = ProcInfo(proccode, method, arg_ids, arg_names, arg_idents, warp)
                self.procs[proccode] = info
                self.proc_defs.append((bid, info))
        self.current_proc: ProcInfo | None = None
        self.counter = 0
        self.visited = set()
        # 逆変換（TS -> sb3）用の対応表: メソッドごとに、変換したブロック ID を
        # 出現順に記録する（blockmap.json として出力。最終目標の往復変換の土台）
        self.block_map = []
        self._cur_blocks = None
        self._cur_set = set()

    def _note_block(self, bid):
        if self._cur_blocks is not None and bid not in self._cur_set:
            self._cur_set.add(bid)
            self._cur_blocks.append(bid)

    def uniq(self) -> int:
        self.counter += 1
        return self.counter

    # ---------- 参照解決 ----------
    def var_ref(self, vid, name=None) -> str:
        info = self.proj.vars_by_id.get(vid)
        if info is None:
            # id で見つからない場合は名前で引く（保険）
            for cand in self.proj.vars_by_id.values():
                if cand.name == name:
                    info = cand
                    break
        if info is None:
            return f"/* unknown var {name} */ 0"
        if info.is_cloud:
            return f'G.cloudGet({json.dumps(info.name, ensure_ascii=False)})'
        if info.scope == "global":
            return f"G.{info.ident}"
        return f"this.{info.ident}"

    def var_assign(self, vid, name, value_expr: str) -> str:
        info = self.proj.vars_by_id.get(vid)
        if info is None:
            for cand in self.proj.vars_by_id.values():
                if cand.name == name:
                    info = cand
                    break
        if info is None:
            return f"/* unknown var {name} */;"
        if info.is_cloud:
            return f'G.cloudSet({json.dumps(info.name, ensure_ascii=False)}, {value_expr});'
        if info.scope == "global":
            return f"G.{info.ident} = {value_expr};"
        return f"this.{info.ident} = {value_expr};"

    def list_ref(self, lid, name=None) -> str:
        info = self.proj.lists_by_id.get(lid)
        if info is None:
            for cand in self.proj.lists_by_id.values():
                if cand.name == name:
                    info = cand
                    break
        if info is None:
            return f"/* unknown list {name} */ new SList()"
        if info.scope == "global":
            return f"G.{info.ident}"
        return f"this.{info.ident}"

    # ---------- 入力・リテラル ----------
    def literal_expr(self, lit) -> str:
        kind = lit[0]
        val = lit[1] if len(lit) > 1 else ""
        if kind in (4, 5, 6, 7, 8):  # 数値系
            try:
                f = float(val)
                return repr(int(f)) if f == int(f) and abs(f) < 1e15 else repr(f)
            except Exception:
                return json.dumps(str(val), ensure_ascii=False)
        if kind == 9:  # 色
            return json.dumps(str(val), ensure_ascii=False)
        if kind == 10:  # テキスト
            return json.dumps(str(val), ensure_ascii=False)
        if kind == 11:  # ブロードキャスト [11, name, id]
            return json.dumps(str(val), ensure_ascii=False)
        if kind == 12:  # 変数参照 [12, name, id]
            vid = lit[2] if len(lit) > 2 else None
            return self.var_ref(vid, val)
        if kind == 13:  # リスト参照 [13, name, id]
            lid = lit[2] if len(lit) > 2 else None
            return self.list_ref(lid, val)
        return json.dumps(str(val), ensure_ascii=False)

    def input_expr(self, block, name: str, default: str = "0") -> str:
        inp = block.get("inputs", {}).get(name)
        if inp is None:
            return default
        primary = inp[1] if len(inp) > 1 else None
        if isinstance(primary, str):
            return self.expr(primary)
        if isinstance(primary, list):
            return self.literal_expr(primary)
        if len(inp) > 2 and isinstance(inp[2], list):
            return self.literal_expr(inp[2])
        if len(inp) > 2 and isinstance(inp[2], str):
            return self.expr(inp[2])
        return default

    def field(self, block, name: str, default=None):
        f = block.get("fields", {}).get(name)
        if f is None:
            return default
        return f[0]

    def field_id(self, block, name: str):
        f = block.get("fields", {}).get(name)
        if f is None or len(f) < 2:
            return None
        return f[1]

    # ---------- 式の生成 ----------
    def expr(self, bid: str) -> str:
        self.visited.add(bid)
        self._note_block(bid)
        b = self.blocks.get(bid)
        if not isinstance(b, dict):
            return "0"
        op = b.get("opcode")
        coverage[op] += 1
        handler = getattr(self, "expr_" + str(op), None)
        if handler is not None:
            return handler(b)
        if op in MENU_OPCODES:
            # メニューは最初のフィールド値を文字列として返す
            fields = b.get("fields", {})
            if fields:
                first = next(iter(fields.values()))
                return json.dumps(str(first[0]), ensure_ascii=False)
            return '""'
        stubbed[op] += 1
        return f'(this.rt.unimplemented({json.dumps(op)}), 0)'

    def _bin(self, b, input_a, input_b, tmpl):
        a = self.input_expr(b, input_a)
        c = self.input_expr(b, input_b)
        return tmpl.format(a=a, b=c)

    def expr_operator_add(self, b): return self._bin(b, "NUM1", "NUM2", "(N({a}) + N({b}))")
    def expr_operator_subtract(self, b): return self._bin(b, "NUM1", "NUM2", "(N({a}) - N({b}))")
    def expr_operator_multiply(self, b): return self._bin(b, "NUM1", "NUM2", "(N({a}) * N({b}))")
    def expr_operator_divide(self, b): return self._bin(b, "NUM1", "NUM2", "(N({a}) / N({b}))")
    def expr_operator_mod(self, b): return self._bin(b, "NUM1", "NUM2", "mod({a}, {b})")
    def expr_operator_equals(self, b): return self._bin(b, "OPERAND1", "OPERAND2", "equals({a}, {b})")
    def expr_operator_lt(self, b): return self._bin(b, "OPERAND1", "OPERAND2", "(compare({a}, {b}) < 0)")
    def expr_operator_gt(self, b): return self._bin(b, "OPERAND1", "OPERAND2", "(compare({a}, {b}) > 0)")
    def expr_operator_and(self, b): return self._bin(b, "OPERAND1", "OPERAND2", "(B({a}) && B({b}))")
    def expr_operator_or(self, b): return self._bin(b, "OPERAND1", "OPERAND2", "(B({a}) || B({b}))")

    def expr_operator_not(self, b):
        return f"(!B({self.input_expr(b, 'OPERAND')}))"

    def expr_operator_join(self, b): return self._bin(b, "STRING1", "STRING2", "(S({a}) + S({b}))")

    def expr_operator_letter_of(self, b):
        letter = self.input_expr(b, "LETTER")
        string = self.input_expr(b, "STRING")
        return f"letterOf({string}, {letter})"

    def expr_operator_length(self, b):
        return f"S({self.input_expr(b, 'STRING')}).length"

    def expr_operator_contains(self, b):
        s = self.input_expr(b, "STRING1")
        c = self.input_expr(b, "STRING2")
        return f"S({s}).toLowerCase().includes(S({c}).toLowerCase())"

    def expr_operator_round(self, b):
        return f"Math.round(N({self.input_expr(b, 'NUM')}))"

    def expr_operator_mathop(self, b):
        op = self.field(b, "OPERATOR", "abs")
        return f"mathop({json.dumps(op)}, {self.input_expr(b, 'NUM')})"

    def expr_operator_random(self, b):
        return f"random({self.input_expr(b, 'FROM')}, {self.input_expr(b, 'TO')})"

    def expr_argument_reporter_string_number(self, b):
        return self._arg_ref(b)

    def expr_argument_reporter_boolean(self, b):
        return self._arg_ref(b)

    def _arg_ref(self, b):
        name = self.field(b, "VALUE", "")
        if self.current_proc is not None:
            for aid, aname in zip(self.current_proc.arg_ids, self.current_proc.arg_names):
                if aname == name:
                    return self.current_proc.arg_idents[aid]
        return f"/* arg {name} */ 0"

    def expr_data_itemoflist(self, b):
        lst = self.list_ref(self.field_id(b, "LIST"), self.field(b, "LIST"))
        return f"{lst}.item({self.input_expr(b, 'INDEX')})"

    def expr_data_itemnumoflist(self, b):
        lst = self.list_ref(self.field_id(b, "LIST"), self.field(b, "LIST"))
        return f"{lst}.itemNum({self.input_expr(b, 'ITEM')})"

    def expr_data_lengthoflist(self, b):
        lst = self.list_ref(self.field_id(b, "LIST"), self.field(b, "LIST"))
        return f"{lst}.length"

    def expr_data_listcontainsitem(self, b):
        lst = self.list_ref(self.field_id(b, "LIST"), self.field(b, "LIST"))
        return f"{lst}.contains({self.input_expr(b, 'ITEM')})"

    def expr_motion_xposition(self, b): return "this.x"
    def expr_motion_yposition(self, b): return "this.y"
    def expr_motion_direction(self, b): return "this.direction"
    def expr_looks_costumenumbername(self, b):
        kind = self.field(b, "NUMBER_NAME", "number")
        return f"this.costumeNumberName({json.dumps(kind)})"
    def expr_sensing_mousex(self, b): return "this.rt.mouse.x"
    def expr_sensing_mousey(self, b): return "this.rt.mouse.y"
    def expr_sensing_mousedown(self, b): return "this.rt.mouse.down"
    def expr_sensing_timer(self, b): return "this.rt.timer()"
    def expr_sensing_dayssince2000(self, b): return "this.rt.daysSince2000()"
    def expr_sensing_username(self, b): return "this.rt.username"
    def expr_sensing_answer(self, b): return "this.rt.answer"

    def expr_sensing_current(self, b):
        menu = self.field(b, "CURRENTMENU", "YEAR")
        return f"this.rt.current({json.dumps(menu)})"

    def expr_sensing_keypressed(self, b):
        key = self.input_expr(b, "KEY_OPTION", '"space"')
        return f"this.rt.keyIsPressed(S({key}))"

    def expr_sensing_distanceto(self, b):
        target = self.input_expr(b, "DISTANCETOMENU", '"_mouse_"')
        if "_mouse_" in target:
            return "this.distanceToMouse()"
        stubbed["sensing_distanceto"] += 1
        return f'(this.rt.unimplemented("sensing_distanceto:sprite"), 0)'

    def expr_translate_getViewerLanguage(self, b):
        return "this.rt.language"

    def expr_sensing_of(self, b):
        prop = self.field(b, "PROPERTY", "")
        obj_expr = self.input_expr(b, "OBJECT", '"_stage_"')
        m = re.match(r'^"(.*)"$', obj_expr)
        obj_name = m.group(1) if m else None
        if obj_name is None:
            stubbed["sensing_of"] += 1
            return '(this.rt.unimplemented("sensing_of:dynamic"), 0)'
        # 組み込みプロパティ
        builtin = {
            "x position": "x", "y position": "y", "direction": "direction",
            "costume number": None, "costume name": None, "size": "size",
        }
        if obj_name == "_stage_":
            # ステージ変数なら G から引く
            for vid, info in self.proj.vars_by_id.items():
                if info.scope == "global" and info.name == prop and not info.is_cloud:
                    return f"G.{info.ident}"
            stubbed["sensing_of"] += 1
            return '(this.rt.unimplemented("sensing_of:stage"), 0)'
        if prop in builtin:
            attr = builtin[prop]
            if attr is not None:
                return f'(this.rt.spriteNamed({json.dumps(obj_name, ensure_ascii=False)})?.{attr} ?? 0)'
            kind = "number" if prop == "costume number" else "name"
            return f'(this.rt.spriteNamed({json.dumps(obj_name, ensure_ascii=False)})?.costumeNumberName({json.dumps(kind)}) ?? 0)'
        # 他スプライトの変数
        return f'(this.rt.spriteNamed({json.dumps(obj_name, ensure_ascii=False)})?.varByName({json.dumps(prop, ensure_ascii=False)}) ?? 0)'


    # ---------- 文の生成 ----------
    def stmt_seq(self, first_id, indent: int) -> list:
        lines = []
        bid = first_id
        seen = set()
        while bid is not None and bid not in seen:
            seen.add(bid)
            self.visited.add(bid)
            self._note_block(bid)
            b = self.blocks.get(bid)
            if not isinstance(b, dict):
                break
            lines.extend(self.stmt(b, indent))
            bid = b.get("next")
        return lines

    def substack(self, b, name: str, indent: int) -> list:
        inp = b.get("inputs", {}).get(name)
        if inp is None or len(inp) < 2 or not isinstance(inp[1], str):
            return []
        return self.stmt_seq(inp[1], indent)

    def stmt(self, b, indent: int) -> list:
        op = b.get("opcode")
        coverage[op] += 1
        pad = "  " * indent
        handler = getattr(self, "stmt_" + str(op), None)
        if handler is not None:
            return handler(b, indent)
        stubbed[op] += 1
        return [f"{pad}this.rt.unimplemented({json.dumps(op)});"]

    # --- データ ---
    def _var_field(self, b):
        vid = self.field_id(b, "VARIABLE")
        if vid is None:
            vid = self.field_id(b, "VAR")
        name = self.field(b, "VARIABLE")
        if name is None:
            name = self.field(b, "VAR")
        return vid, name

    def stmt_data_setvariableto(self, b, indent):
        pad = "  " * indent
        vid, name = self._var_field(b)
        return [pad + self.var_assign(vid, name, self.input_expr(b, "VALUE"))]

    def stmt_data_changevariableby(self, b, indent):
        pad = "  " * indent
        vid, name = self._var_field(b)
        info = self.proj.vars_by_id.get(vid)
        delta = self.input_expr(b, "VALUE")
        if info is not None and info.is_cloud:
            ref = f'G.cloudGet({json.dumps(info.name, ensure_ascii=False)})'
            return [pad + f'G.cloudSet({json.dumps(info.name, ensure_ascii=False)}, N({ref}) + N({delta}));']
        ref = self.var_ref(vid, name)
        return [pad + f"{ref} = N({ref}) + N({delta});"]

    def _list_target(self, b):
        return self.list_ref(self.field_id(b, "LIST"), self.field(b, "LIST"))

    def stmt_data_addtolist(self, b, indent):
        return ["  " * indent + f"{self._list_target(b)}.add({self.input_expr(b, 'ITEM')});"]

    def stmt_data_deleteoflist(self, b, indent):
        return ["  " * indent + f"{self._list_target(b)}.delete({self.input_expr(b, 'INDEX')});"]

    def stmt_data_deletealloflist(self, b, indent):
        return ["  " * indent + f"{self._list_target(b)}.deleteAll();"]

    def stmt_data_insertatlist(self, b, indent):
        item = self.input_expr(b, "ITEM")
        index = self.input_expr(b, "INDEX")
        return ["  " * indent + f"{self._list_target(b)}.insert({item}, {index});"]

    def stmt_data_replaceitemoflist(self, b, indent):
        index = self.input_expr(b, "INDEX")
        item = self.input_expr(b, "ITEM")
        return ["  " * indent + f"{self._list_target(b)}.replace({index}, {item});"]

    def _noop_monitor(self, b, indent):
        return ["  " * indent + "/* モニター表示の切替のみ: 実行時は何もしない */"]

    stmt_data_showvariable = _noop_monitor
    stmt_data_hidevariable = _noop_monitor
    stmt_data_showlist = _noop_monitor
    stmt_data_hidelist = _noop_monitor

    # --- 制御 ---
    def stmt_control_if(self, b, indent):
        pad = "  " * indent
        cond = self.input_expr(b, "CONDITION", "false")
        lines = [f"{pad}if (B({cond})) {{"]
        lines += self.substack(b, "SUBSTACK", indent + 1)
        lines.append(f"{pad}}}")
        return lines

    def stmt_control_if_else(self, b, indent):
        pad = "  " * indent
        cond = self.input_expr(b, "CONDITION", "false")
        lines = [f"{pad}if (B({cond})) {{"]
        lines += self.substack(b, "SUBSTACK", indent + 1)
        lines.append(f"{pad}}} else {{")
        lines += self.substack(b, "SUBSTACK2", indent + 1)
        lines.append(f"{pad}}}")
        return lines

    def stmt_control_repeat(self, b, indent):
        pad = "  " * indent
        times = self.input_expr(b, "TIMES")
        uid = self.uniq()
        var = f"_rep{uid}"
        cnt = f"_cnt{uid}"
        # Scratch の repeat は回数をループ開始時に1回だけ評価する。
        # 条件式の中で再評価すると、本体でリスト長などが変わるループの回数が原作とズレる。
        lines = [f"{pad}const {cnt} = Math.max(0, Math.floor(N({times})));",
                 f"{pad}for (let {var} = 0; {var} < {cnt}; {var}++) {{"]
        lines += self.substack(b, "SUBSTACK", indent + 1)
        lines.append(f"{pad}  if (!this.rt.warpActive) yield;")
        lines.append(f"{pad}}}")
        return lines

    def stmt_control_repeat_until(self, b, indent):
        pad = "  " * indent
        cond = self.input_expr(b, "CONDITION", "true")
        lines = [f"{pad}while (!B({cond})) {{"]
        lines += self.substack(b, "SUBSTACK", indent + 1)
        lines.append(f"{pad}  if (!this.rt.warpActive) yield;")
        lines.append(f"{pad}}}")
        return lines

    def stmt_control_while(self, b, indent):
        # TurboWarp 拡張の while ループ (17.1 で初出、1件)。条件が真の間繰り返す。
        pad = "  " * indent
        cond = self.input_expr(b, "CONDITION", "false")
        lines = [f"{pad}while (B({cond})) {{"]
        lines += self.substack(b, "SUBSTACK", indent + 1)
        lines.append(f"{pad}  if (!this.rt.warpActive) yield;")
        lines.append(f"{pad}}}")
        return lines

    def stmt_control_forever(self, b, indent):
        pad = "  " * indent
        lines = [f"{pad}while (true) {{"]
        lines += self.substack(b, "SUBSTACK", indent + 1)
        # warp 中でも予算超過時は譲る（安全弁。docs/COVERAGE.md 参照）
        lines.append(f"{pad}  if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;")
        lines.append(f"{pad}}}")
        return lines

    def stmt_control_wait(self, b, indent):
        return ["  " * indent + f"yield {{ waitSeconds: N({self.input_expr(b, 'DURATION')}) }};"]

    def stmt_control_wait_until(self, b, indent):
        cond = self.input_expr(b, "CONDITION", "true")
        return ["  " * indent + f"yield {{ waitUntil: () => B({cond}) }};"]

    def stmt_control_stop(self, b, indent):
        pad = "  " * indent
        opt = self.field(b, "STOP_OPTION", "all")
        if opt == "all":
            return [f"{pad}this.rt.stopAll();", f"{pad}return;"]
        if opt == "this script":
            return [f"{pad}return;"]
        if opt == "other scripts in sprite":
            return [f"{pad}this.rt.stopOtherScriptsInSprite(this);"]
        return [f"{pad}/* stop: {opt} */"]

    # --- 手順呼び出し ---
    def stmt_procedures_call(self, b, indent):
        pad = "  " * indent
        mut = b.get("mutation", {})
        proccode = mut.get("proccode", "")
        info = self.procs.get(proccode)
        if info is None:
            stubbed["procedures_call"] += 1
            return [f"{pad}this.rt.unimplemented({json.dumps('procedures_call:' + proccode)});"]
        try:
            arg_ids = json.loads(mut.get("argumentids", "[]"))
        except Exception:
            arg_ids = info.arg_ids
        args = []
        for aid in arg_ids:
            inp = b.get("inputs", {}).get(aid)
            if inp is None:
                args.append("0")
            elif len(inp) > 1 and isinstance(inp[1], str):
                args.append(self.expr(inp[1]))
            elif len(inp) > 1 and isinstance(inp[1], list):
                args.append(self.literal_expr(inp[1]))
            else:
                args.append("0")
        return [f"{pad}yield* this.{info.method}({', '.join(args)});"]

    # --- イベント ---
    def stmt_event_broadcast(self, b, indent):
        name = self.input_expr(b, "BROADCAST_INPUT")
        return ["  " * indent + f"this.rt.broadcast(S({name}));"]

    # --- 動き ---
    def stmt_motion_movesteps(self, b, indent):
        return ["  " * indent + f"this.moveSteps({self.input_expr(b, 'STEPS')});"]
    def stmt_motion_gotoxy(self, b, indent):
        x = self.input_expr(b, "X"); y = self.input_expr(b, "Y")
        return ["  " * indent + f"this.gotoXY({x}, {y});"]
    def stmt_motion_setx(self, b, indent):
        return ["  " * indent + f"this.setX({self.input_expr(b, 'X')});"]
    def stmt_motion_sety(self, b, indent):
        return ["  " * indent + f"this.setY({self.input_expr(b, 'Y')});"]
    def stmt_motion_changexby(self, b, indent):
        return ["  " * indent + f"this.changeXBy({self.input_expr(b, 'DX')});"]
    def stmt_motion_changeyby(self, b, indent):
        return ["  " * indent + f"this.changeYBy({self.input_expr(b, 'DY')});"]
    def stmt_motion_pointindirection(self, b, indent):
        return ["  " * indent + f"this.pointInDirection({self.input_expr(b, 'DIRECTION')});"]
    def stmt_motion_turnright(self, b, indent):
        return ["  " * indent + f"this.turnRight({self.input_expr(b, 'DEGREES')});"]
    def stmt_motion_turnleft(self, b, indent):
        return ["  " * indent + f"this.turnLeft({self.input_expr(b, 'DEGREES')});"]
    def stmt_motion_setrotationstyle(self, b, indent):
        style = self.field(b, "STYLE", "all around")
        return ["  " * indent + f"this.rotationStyle = {json.dumps(style)};"]
    def stmt_motion_pointtowards(self, b, indent):
        pad = "  " * indent
        target = self.input_expr(b, "TOWARDS", '"_mouse_"')
        if "_mouse_" in target:
            return [pad + "this.pointInDirection(Math.atan2(this.rt.mouse.x - this.x, this.rt.mouse.y - this.y) * 180 / Math.PI);"]
        stubbed["motion_pointtowards"] += 1
        return [pad + 'this.rt.unimplemented("motion_pointtowards:sprite");']

    # --- 見た目 ---
    def stmt_looks_switchcostumeto(self, b, indent):
        return ["  " * indent + f"this.switchCostume({self.input_expr(b, 'COSTUME')});"]
    def stmt_looks_nextcostume(self, b, indent):
        return ["  " * indent + "this.nextCostume();"]
    def stmt_looks_setsizeto(self, b, indent):
        return ["  " * indent + f"this.size = N({self.input_expr(b, 'SIZE')});"]
    def stmt_looks_show(self, b, indent):
        return ["  " * indent + "this.visible = true;"]
    def stmt_looks_hide(self, b, indent):
        return ["  " * indent + "this.visible = false;"]
    def stmt_looks_cleargraphiceffects(self, b, indent):
        return ["  " * indent + "this.clearEffects();"]
    def stmt_looks_seteffectto(self, b, indent):
        effect = self.field(b, "EFFECT", "color")
        effect_hist[effect] += 1
        return ["  " * indent + f"this.setEffect({json.dumps(effect)}, {self.input_expr(b, 'VALUE')});"]
    def stmt_looks_changeeffectby(self, b, indent):
        effect = self.field(b, "EFFECT", "color")
        effect_hist[effect] += 1
        return ["  " * indent + f"this.changeEffect({json.dumps(effect)}, {self.input_expr(b, 'CHANGE')});"]

    # --- ペン ---
    def stmt_pen_clear(self, b, indent):
        return ["  " * indent + "this.rt.penLayer.clear();"]
    def stmt_pen_penDown(self, b, indent):
        return ["  " * indent + "this.penDown();"]
    def stmt_pen_penUp(self, b, indent):
        return ["  " * indent + "this.penUp();"]
    def stmt_pen_stamp(self, b, indent):
        return ["  " * indent + "this.stamp();"]
    def stmt_pen_setPenColorToColor(self, b, indent):
        return ["  " * indent + f"this.setPenColor({self.input_expr(b, 'COLOR')});"]
    def stmt_pen_setPenSizeTo(self, b, indent):
        return ["  " * indent + f"this.setPenSize({self.input_expr(b, 'SIZE')});"]
    def stmt_pen_changePenSizeBy(self, b, indent):
        return ["  " * indent + f"this.changePenSize({self.input_expr(b, 'SIZE')});"]

    def _pen_param(self, b) -> str:
        return self.input_expr(b, "COLOR_PARAM", '"color"')

    def stmt_pen_setPenColorParamTo(self, b, indent):
        param = self._pen_param(b)
        return ["  " * indent + f"this.setPenParam(S({param}), {self.input_expr(b, 'VALUE')});"]
    def stmt_pen_changePenColorParamBy(self, b, indent):
        param = self._pen_param(b)
        return ["  " * indent + f"this.changePenParam(S({param}), {self.input_expr(b, 'VALUE')});"]

    # --- 音 ---
    def stmt_sound_play(self, b, indent):
        pad = "  " * indent
        name = self.input_expr(b, "SOUND_MENU")
        # 名前はリテラルのはず。対象スプライトのサウンドから asset を引く
        m = re.match(r'^"(.*)"$', name)
        if m:
            sname = m.group(1)
            for s in self.t.get("sounds", []):
                if s["name"] == sname:
                    return [pad + f"this.rt.soundPlay({json.dumps(s['md5ext'])});"]
        # 名前が動的（引数・変数）の場合は実行時に引く
        return [pad + f"this.playSoundByName(S({name}));"]

    # --- 調べる ---
    def stmt_sensing_askandwait(self, b, indent):
        return ["  " * indent + f"yield* this.rt.askGen(S({self.input_expr(b, 'QUESTION')}));"]
    def stmt_sensing_resettimer(self, b, indent):
        return ["  " * indent + "this.rt.resetTimer();"]


    # ---------- スクリプト/クラス生成 ----------
    def top_blocks(self):
        tops = []
        for bid, b in self.blocks.items():
            if isinstance(b, dict) and b.get("topLevel"):
                tops.append((bid, b))
        return tops

    def gen_target_file(self) -> str:
        used_class = set()
        class_name = sanitize(self.name, used_class, prefix_on_base=False)
        lines = []
        A = lines.append
        A("// このファイルは tools/transpile.py による自動生成。手で編集しないこと。")
        A(f"// 元ターゲット: {self.name}")
        A('import { Sprite, Runtime, ScriptGen } from "../runtime/runtime.js";')
        A('__IMPORT_SLIST__')
        A('__IMPORT_CAST__')
        A('import { G } from "./globals.js";')
        A("")
        # 変数名マッピングのコメント
        for vid, ident in self.local_var_idents.items():
            orig = self.proj.vars_by_id[vid].name
            if orig != ident:
                A(f"// var: {json.dumps(orig, ensure_ascii=False)} -> this.{ident}")
        for lid, ident in self.local_list_idents.items():
            orig = self.proj.lists_by_id[lid].name
            if orig != ident:
                A(f"// list: {json.dumps(orig, ensure_ascii=False)} -> this.{ident}")
        A("")
        A(f"export class {class_name} extends Sprite {{")
        # フィールド宣言
        for vid, ident in self.local_var_idents.items():
            init = self.t.get("variables", {}).get(vid, [None, 0])[1]
            A(f"  {ident}: any = {ts_literal(init)};")
        for lid, ident in self.local_list_idents.items():
            init = self.t.get("lists", {}).get(lid, [None, []])[1]
            A(f"  {ident} = new SList({ts_literal(init)});")
        A("")
        A("  constructor(rt: Runtime) {")
        A(f"    super(rt, {json.dumps(self.name, ensure_ascii=False)});")
        costumes = self.t.get("costumes", [])
        if costumes:
            A("    this.costumes = [")
            for c in costumes:
                A(f"      {{ name: {json.dumps(c['name'], ensure_ascii=False)}, assetFile: {json.dumps(c['md5ext'])}, rotationCenterX: {c.get('rotationCenterX', 0)}, rotationCenterY: {c.get('rotationCenterY', 0)} }},")
            A("    ];")
            A("    this.loadCostumeImages();")
        sounds = self.t.get("sounds", [])
        if sounds:
            A("    this.sounds = [")
            for s in sounds:
                A(f"      {{ name: {json.dumps(s['name'], ensure_ascii=False)}, assetFile: {json.dumps(s['md5ext'])} }},")
            A("    ];")
        A(f"    this.x = {ts_literal(self.t.get('x', 0))};")
        A(f"    this.y = {ts_literal(self.t.get('y', 0))};")
        A(f"    this.direction = {ts_literal(self.t.get('direction', 90))};")
        A(f"    this.size = {ts_literal(self.t.get('size', 100))};")
        A(f"    this.visible = {'true' if self.t.get('visible', True) else 'false'};")
        A("  }")
        A("")
        if self.local_var_idents:
            A("  varByName(name: string): any {")
            A("    switch (name) {")
            for vid, ident in self.local_var_idents.items():
                orig = self.proj.vars_by_id[vid].name
                A(f"      case {json.dumps(orig, ensure_ascii=False)}: return this.{ident};")
            A("      default: return 0;")
            A("    }")
            A("  }")
            A("")

        # ハット登録
        scripts = []  # (method name, hatKey or None, body lines)
        script_no = 0
        for bid, b in self.top_blocks():
            op = b.get("opcode")
            if op == "procedures_definition":
                continue
            script_no += 1
            method = f"script{script_no}"
            hat_key = None
            if op == "event_whenflagclicked":
                hat_key = "flag"
            elif op == "event_whenbroadcastreceived":
                hat_key = "broadcast:" + str(self.field(b, "BROADCAST_OPTION", ""))
            elif op == "event_whenkeypressed":
                hat_key = "key:" + str(self.field(b, "KEY_OPTION", ""))
            else:
                notes.append(f"{self.name}: topLevel の非ハットブロック {op} はスクリプトとして登録した（hatKey なし）")
                hat_key = None
            coverage[op] += 1
            self.current_proc = None
            self._cur_blocks = []
            self._cur_set = set()
            body = self.stmt_seq(b.get("next"), 3)
            self.block_map.append({
                "kind": "script", "method": method, "hat": op, "hatKey": hat_key,
                "hatBlock": bid, "blocks": self._cur_blocks,
            })
            self._cur_blocks = None
            scripts.append((method, hat_key, body, op))

        A("  registerHats(): void {")
        for method, hat_key, _body, _op in scripts:
            if hat_key is not None:
                A(f"    this.rt.registerHat(this, {json.dumps(hat_key, ensure_ascii=False)}, () => this.{method}());")
        A("  }")
        A("")
        for method, hat_key, body, op in scripts:
            A(f"  // hat: {op}" + (f" ({hat_key})" if hat_key else ""))
            A(f"  *{method}(): ScriptGen {{")
            lines.extend(body)
            A("  }")
            A("")
        # 手順
        for def_id, info in self.proc_defs:
            b = self.blocks[def_id]
            self.current_proc = info
            self._cur_blocks = []
            self._cur_set = set()
            params = ", ".join(f"{info.arg_idents[aid]}: any" for aid in info.arg_ids)
            A(f"  // procedure: {json.dumps(info.proccode, ensure_ascii=False)}" + (" (warp)" if info.warp else ""))
            A(f"  *{info.method}({params}): ScriptGen {{")
            if info.warp:
                # warp はスレッドの実行状態として呼び出し先へ伝播する（scratch-vm の意味論）
                A("    this.rt.pushWarp();")
                A("    try {")
                lines.extend(self.stmt_seq(b.get("next"), 4))
                A("    } finally {")
                A("      this.rt.popWarp();")
                A("    }")
            else:
                lines.extend(self.stmt_seq(b.get("next"), 3))
            self.block_map.append({
                "kind": "procedure", "method": info.method, "proccode": info.proccode,
                "warp": info.warp, "definitionBlock": def_id,
                "prototypeBlock": b["inputs"]["custom_block"][1],
                "args": [{"id": aid, "name": aname, "ident": info.arg_idents[aid]}
                         for aid, aname in zip(info.arg_ids, info.arg_names)],
                "blocks": self._cur_blocks,
            })
            self._cur_blocks = None
            A("  }")
            A("")
        self.current_proc = None
        A("}")
        text = "\n".join(lines) + "\n"
        # 未使用の import は出さない（生成ファイルの可読性のため、使用している識別子だけを残す）
        body = "\n".join(l for l in lines if not l.startswith("__IMPORT_"))
        cast_names = [("toNumber", "N"), ("toString", "S"), ("toBoolean", "B"),
                      ("compare", None), ("equals", None), ("mod", None),
                      ("random", None), ("mathop", None), ("letterOf", None)]
        used_cast = []
        for orig, alias in cast_names:
            ident = alias or orig
            if re.search(rf"(?<![A-Za-z0-9_]){ident}(?=\()", body):
                used_cast.append(f"{orig} as {alias}" if alias else orig)
        slist_line = 'import { SList } from "../runtime/list.js";' if re.search(r"(?<![A-Za-z0-9_])SList(?![A-Za-z0-9_])", body) else ""
        cast_line = f'import {{ {", ".join(used_cast)} }} from "../runtime/cast.js";' if used_cast else ""
        text = text.replace("__IMPORT_SLIST__\n", slist_line + "\n" if slist_line else "")
        text = text.replace("__IMPORT_CAST__\n", cast_line + "\n" if cast_line else "")
        return text

    def target_map(self):
        # 逆変換用のターゲット単位の対応表（変数/リスト/アセット/メソッド）
        return {
            "name": self.name,
            "variables": [{"id": vid, "name": self.proj.vars_by_id[vid].name, "ident": ident}
                          for vid, ident in self.local_var_idents.items()],
            "lists": [{"id": lid, "name": self.proj.lists_by_id[lid].name, "ident": ident}
                      for lid, ident in self.local_list_idents.items()],
            "costumes": [{"name": c["name"], "assetFile": c["md5ext"]}
                         for c in self.t.get("costumes", [])],
            "sounds": [{"name": s["name"], "assetFile": s["md5ext"]}
                       for s in self.t.get("sounds", [])],
            "methods": self.block_map,
        }


def stage_list_entries(proj: Project):
    """分割生成の対象になるステージリスト (info, 初期値) の一覧を返す。"""
    stage = next(t for t in proj.targets if t.get("isStage"))
    entries = []
    for lid, v in stage.get("lists", {}).items():
        info = proj.lists_by_id[lid]
        # ユーザー指示で丸ごと削除した要素 (2026-11-22): フェスアクセス表示の
        # リスト (フェス会場への URL 入り。16.9 では「osamepurinフェス開催中！」、
        # 17.1 では「Nichiumフェス開催中！」) は生成しない。
        if info.name in ("osamepurinフェス開催中！", "Nichiumフェス開催中！"):
            continue
        entries.append((info, v[1]))
    return entries


def gen_stage_list_file(info, initial) -> str:
    """ステージリスト 1 件分の初期値ファイル (lists/stage/<ident>.ts) を生成する。"""
    lines = []
    A = lines.append
    A(f"// ステージリスト {json.dumps(info.name, ensure_ascii=False)} の初期値。自動生成。")
    A("// リスト管理は TACT-AIM の核のため 1 リスト 1 ファイルに分割している")
    A("// (ユーザー指示 2026-11-22)。globals.ts が集めて G を組み立てる。")
    A('import { SVal } from "../../../runtime/cast.js";')
    A("")
    A(f"const initial: SVal[] = {ts_literal(initial)};")
    A("export default initial;")
    return "\n".join(lines) + "\n"


def gen_globals(proj: Project) -> str:
    stage = next(t for t in proj.targets if t.get("isStage"))
    lines = []
    A = lines.append
    A("// ステージ変数・リスト（全スプライト共有）とクラウド変数の格納先。自動生成。")
    A('import { SList } from "../runtime/list.js";')
    A('import { CloudStore } from "../runtime/runtime.js";')
    A('import { SVal } from "../runtime/cast.js";')
    for info, _ in stage_list_entries(proj):
        A(f'import {info.ident}_initial from "./lists/stage/{info.ident}.js";')
    A("")
    A("class Globals {")
    for vid, v in stage.get("variables", {}).items():
        info = proj.vars_by_id[vid]
        if info.is_cloud:
            continue
        A(f"  {info.ident}: any = {ts_literal(v[1])}; // {json.dumps(info.name, ensure_ascii=False)}")
    for info, _ in stage_list_entries(proj):
        A(f"  {info.ident} = new SList({info.ident}_initial); // {json.dumps(info.name, ensure_ascii=False)}")
    A("")
    A("  private cloudStore: CloudStore | null = null;")
    A("  private cloudLocal = new Map<string, SVal>();")
    A("  bindCloud(cs: CloudStore): void {")
    A("    this.cloudStore = cs;")
    for vid, v in stage.get("variables", {}).items():
        info = proj.vars_by_id[vid]
        if info.is_cloud:
            A(f"    cs.init({json.dumps(info.name, ensure_ascii=False)}, {ts_literal(v[1])});")
    A("  }")
    A("  cloudGet(name: string): SVal {")
    A("    if (this.cloudStore) return this.cloudStore.get(name);")
    A("    return this.cloudLocal.get(name) ?? 0;")
    A("  }")
    A("  cloudSet(name: string, value: SVal): void {")
    A("    this.cloudLocal.set(name, value);")
    A("    if (this.cloudStore) this.cloudStore.set(name, value);")
    A("  }")
    A("}")
    A("")
    A("export const G = new Globals();")
    return "\n".join(lines) + "\n"


def main():
    with zipfile.ZipFile(SB3) as z:
        pj = json.loads(z.read("project.json"))
    proj = Project(pj)
    GEN.mkdir(parents=True, exist_ok=True)
    DOCS.mkdir(parents=True, exist_ok=True)

    imports = []
    creations = []
    file_by_target = {}
    all_visited = set()
    target_maps = []
    for t in proj.targets:
        if t.get("isStage"):
            continue
        tt = TargetTranspiler(proj, t)
        slug = sanitize(t["name"], set(), prefix_on_base=False)
        fname = f"{slug}.ts"
        (GEN / fname).write_text(tt.gen_target_file(), encoding="utf-8")
        target_maps.append(tt.target_map())
        for bid in tt.visited:
            all_visited.add((t["name"], bid))
        # 定義・プロトタイプ自体は処理済みとして数える
        for bid, b in t.get("blocks", {}).items():
            if isinstance(b, dict) and b.get("opcode") in ("procedures_definition", "procedures_prototype"):
                all_visited.add((t["name"], bid))
        class_name = sanitize(t["name"], set(), prefix_on_base=False)
        file_by_target[t["name"]] = (fname, class_name)
        # 蒸留済みクラスが src/distilled/ にあればそちらを使う（Phase 2 の置換フック）
        distilled = ROOT / "src" / "distilled" / fname
        origin = "../distilled" if distilled.exists() else "."
        imports.append(f'import {{ {class_name} }} from "{origin}/{fname[:-3]}.js";')
        creations.append(f"    new {class_name}(rt),")

    (GEN / "globals.ts").write_text(gen_globals(proj), encoding="utf-8")
    # ステージリストは 1 リスト 1 ファイルで lists/stage/ へ分割生成する。
    # 生成対象から外れたファイルが残らないよう、陳腐化した .ts は消す。
    lists_dir = GEN / "lists" / "stage"
    lists_dir.mkdir(parents=True, exist_ok=True)
    written = set()
    for info, initial in stage_list_entries(proj):
        fname = f"{info.ident}.ts"
        (lists_dir / fname).write_text(gen_stage_list_file(info, initial), encoding="utf-8")
        written.add(fname)
    for stale in lists_dir.glob("*.ts"):
        if stale.name not in written:
            stale.unlink()

    stage = next(t for t in proj.targets if t.get("isStage"))
    stage_costumes = stage.get("costumes", [])
    lines = []
    A = lines.append
    A("// プロジェクトの組み立て（自動生成）。")
    A('import { Runtime } from "../runtime/runtime.js";')
    A('import { G } from "./globals.js";')
    for imp in imports:
        A(imp)
    A("")
    A("export function createProject(rt: Runtime): void {")
    A("  G.bindCloud(rt.cloud);")
    if stage_costumes:
        A("  rt.backdrop.images = [")
        for c in stage_costumes:
            A(f"    (() => {{ const img = new Image(); img.src = \"assets/{c['md5ext'].rsplit('.', 1)[-1]}/{c['md5ext']}\"; return img; }})(),")
        A("  ];")
    A("  const sprites = [")
    for c in creations:
        A(c)
    A("  ];")
    A("  rt.sprites = sprites;")
    A("  for (const s of sprites) s.registerHats();")
    A("}")
    (GEN / "project.ts").write_text("\n".join(lines) + "\n", encoding="utf-8")

    # 逆変換（TS -> sb3）用の対応表: メソッド ↔ 元ブロック ID、変数/リスト ↔ 識別子
    blockmap = {
        "globals": {
            "variables": [{"id": vid, "name": info.name, "ident": getattr(info, "ident", None),
                           "cloud": info.is_cloud}
                          for vid, info in proj.vars_by_id.items() if info.scope == "global"],
            "lists": [{"id": lid, "name": info.name, "ident": getattr(info, "ident", None)}
                      for lid, info in proj.lists_by_id.items() if info.scope == "global"],
        },
        "broadcasts": proj.broadcasts,
        "targets": target_maps,
    }
    (GEN / "blockmap.json").write_text(
        json.dumps(blockmap, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    # 到達可能性の集計（実行されないブロックの内訳）
    unvisited_hist = Counter()
    total_dict_blocks = 0
    for t in proj.targets:
        for bid, b in t.get("blocks", {}).items():
            if not isinstance(b, dict):
                continue
            total_dict_blocks += 1
            if (t["name"], bid) not in all_visited:
                unvisited_hist[b.get("opcode")] += 1
    unvisited_total = sum(unvisited_hist.values())

    # カバレッジレポート
    total_blocks = sum(len(t.get("blocks", {})) for t in proj.targets if isinstance(t.get("blocks"), dict))
    rep = []
    R = rep.append
    R("# 変換カバレッジ（tools/transpile.py の生成レポート）")
    R("")
    R(f"- 総ブロック数（project.json 実測）: {total_blocks}")
    R(f"- 実行到達可能なブロック: {total_dict_blocks - unvisited_total}")
    R(f"- 実行到達不可能なブロック: {unvisited_total}（下記の内訳参照。Scratch VM でも実行されない）")
    R(f"- opcode 種類: {len(coverage)}")
    R(f"- ブロック対応表: `src/generated/blockmap.json`（メソッド ↔ 元ブロック ID、変数/リスト ↔ 識別子。TS → sb3 逆変換用）")
    R("")
    R("| opcode | 出現 | スタブ（未変換） |")
    R("|---|---:|---:|")
    for op, cnt in coverage.most_common():
        R(f"| `{op}` | {cnt} | {stubbed.get(op, 0)} |")
    R("")
    R("## グラフィック効果の使用内訳（looks_seteffectto / changeeffectby の EFFECT 別）")
    R("")
    for eff, cnt in effect_hist.most_common():
        R(f"- {eff}: {cnt}")
    R("")
    R("注: Canvas 2D で再現できるのは ghost / brightness / color の近似まで。")
    R("fisheye / whirl / pixelate / mosaic は WebGL シェーダ効果のため値は保持するが描画は近似になる。")
    R("")
    R("## 意味論メモ（ランタイムの仕様判断）")
    R("")
    R("- warp は手順定義単位ではなくスレッドの実行状態として扱い、呼び出し先へ伝播させる（scratch-vm の意味論）。")
    R("  本作の Cloud(warp) → Load cloud data(非warp) のような設計はこの伝播が前提であり、伝播させないと起動時の ID 割り当てループが進まない。")
    R("- warp 中でも 1 回の実行が 100ms を超えたら 1 フレーム譲る安全弁を入れた（ブラウザ固着防止）。")
    R("- repeat の回数はループ開始時に 1 回だけ評価する（Scratch の意味論）。条件式で再評価すると、本体でリストを縮めるループ（例: Ranking の選抜ソート）の回数が原作より少なくなる。")
    R("- compare の空文字列は数値 0 ではなく NaN として扱い文字列比較に落とす（scratch-vm Cast.compare）。\"\" と \"0\" を等しいと判定すると、letter of の終端判定が \"0\" の文字で誤発し、\"0\" を含むフィールドのパース（Load map 等）が途中で止まる。")
    R("- 目標 FPS は TurboWarp の既定に合わせて 60 とした（要オラクル実測で校正）。")
    R("")
    R("## 実行到達不可能なブロックの内訳")
    R("")
    R("大半は procedures_prototype にぶら下がる引数レポーターのメタデータ複製と、")
    R("ハットに接続されていない切り離された断片（作者の残したデッドコード）であり、原作でも実行されない。")
    R("")
    for op, cnt in unvisited_hist.most_common():
        R(f"- `{op}`: {cnt}")
    R("")
    if notes:
        R("## 変換時の注記")
        R("")
        for n in notes:
            R(f"- {n}")
    (DOCS / "COVERAGE.md").write_text("\n".join(rep) + "\n", encoding="utf-8")

    stub_total = sum(stubbed.values())
    print(f"targets: {len(proj.targets)}  opcodes seen: {len(coverage)}  stubbed blocks: {stub_total}")
    for op, cnt in stubbed.most_common():
        print(f"  STUB {op}: {cnt}")


if __name__ == "__main__":
    main()
