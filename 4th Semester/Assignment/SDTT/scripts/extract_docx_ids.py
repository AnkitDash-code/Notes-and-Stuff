import zipfile, xml.etree.ElementTree as ET, re, os, json, sys

docx_path = r"C:\Users\ASUS\Desktop\college\Assignment\SDTT\TestCasePrep_Section_Group10.docx"
out_text = "docx_text.txt"
out_ids_json = "docx_ids.json"
out_report = "docx_ids_report.txt"

if not os.path.exists(docx_path):
    print(f"DOCX not found: {docx_path}")
    sys.exit(2)

with zipfile.ZipFile(docx_path) as z:
    try:
        xml = z.read("word/document.xml")
    except KeyError:
        print("word/document.xml not found inside docx")
        sys.exit(3)

root = ET.fromstring(xml)
ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
paras = []
for p in root.findall('.//w:p', ns):
    texts = [t.text for t in p.findall('.//w:t', ns) if t.text]
    paras.append(''.join(texts))
text = '\n'.join(paras)
open(out_text, 'w', encoding='utf-8').write(text)

# Find candidate IDs like TC-BVA-01, IT-SF-01, UT_MT_01, TC-NEW-33 etc.
pattern = re.compile(r"\b[A-Z]{1,6}(?:[-_][A-Z0-9]+)*[-_]\d{2,3}\b")
ids = sorted(set(re.findall(pattern, text)))

# Walk tests/ directory and check occurrences
workspace_root = os.getcwd()
tests_dir = os.path.join(workspace_root, 'tests')
present = {}
for id in ids:
    found = False
    occurrences = []
    if os.path.isdir(tests_dir):
        for rootd, dirs, files in os.walk(tests_dir):
            for fname in files:
                if fname.endswith('.py'):
                    fpath = os.path.join(rootd, fname)
                    try:
                        with open(fpath, 'r', encoding='utf-8') as f:
                            content = f.read()
                        if id in content:
                            found = True
                            occurrences.append(os.path.relpath(fpath, workspace_root))
                    except Exception:
                        pass
    present[id] = {'found': found, 'files': occurrences}

open(out_ids_json, 'w', encoding='utf-8').write(json.dumps(present, indent=2))

lines = []
lines.append(f"Found {len(ids)} candidate IDs in DOCX")
for id in ids:
    info = present[id]
    lines.append(f"{id}: {'FOUND' if info['found'] else 'MISSING'}")
    if info['found']:
        lines.append("  Files: " + ', '.join(info['files']))

open(out_report, 'w', encoding='utf-8').write('\n'.join(lines))
print('\n'.join(lines))
