"""python tools/struktur.py -> docs/STRUKTUR.md (daftar semua folder dan file)"""
import pathlib
r=pathlib.Path(__file__).resolve().parent.parent
def isi(d,i=0):
    for f in sorted(d.iterdir(),key=lambda f:(f.is_file(),f.name.lower())):
        if f.name in ('.git','__pycache__','dist','node_modules'): continue
        yield '  '*i+f.name+('/' if f.is_dir() else '')
        if f.is_dir(): yield from isi(f,i+1)
(r/'docs/STRUKTUR.md').touch()
(r/'docs/STRUKTUR.md').write_text('# Struktur repo (otomatis)\n\n```\nmine-anim/\n'+'\n'.join(isi(r,1))+'\n```\n',encoding='utf-8')
print('docs/STRUKTUR.md')
