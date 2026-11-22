import zipfile, json, sys
path = sys.argv[1]
pj = json.loads(zipfile.ZipFile(path).read('project.json'))
issues = []
for t in pj['targets']:
    b = t.get('blocks') or {}
    ids = set(b.keys())
    # 文位置にあるブロックの集合: next 参照先 / SUBSTACK 先 / topLevel
    stmt_pos = set()
    for bid, blk in b.items():
        if not isinstance(blk, dict): continue
        if blk.get('next'): stmt_pos.add(blk['next'])
        for iname, iv in (blk.get('inputs') or {}).items():
            if iname.startswith('SUBSTACK') and isinstance(iv, list) and len(iv) > 1 and isinstance(iv[1], str):
                stmt_pos.add(iv[1])
        if blk.get('topLevel'): stmt_pos.add(bid)
    for bid, blk in b.items():
        if not isinstance(blk, dict): continue
        op = blk.get('opcode') or ''
        if op.startswith('argument_reporter') and bid in stmt_pos:
            issues.append(f"{t['name']}: reporter in statement position: {op}({bid}) parent={blk.get('parent')}")
        for iname, iv in (blk.get('inputs') or {}).items():
            if iname.startswith('SUBSTACK') or iname == 'custom_block': continue
            if isinstance(iv, list):
                for x in iv[1:]:
                    if isinstance(x, str):
                        if x not in ids:
                            issues.append(f"{t['name']}: {op}({bid}) input {iname} -> MISSING {x}")
                        else:
                            xb = b[x]
                            xop = xb.get('opcode') or ''
                            is_reporter = xop.startswith(('operator_', 'argument_', 'data_item', 'data_length', 'data_list', 'sensing_', 'motion_', 'translate_', 'looks_costume', 'looks_backdrop', 'sound_'))
                            if not xb.get('shadow') and not is_reporter:
                                issues.append(f"{t['name']}: {op}({bid}) input {iname} -> non-reporter {xop}({x})")
print(f"{path}: {len(issues)} issues")
for i in issues: print(' ', i)
