"""Salin skill/ ke lokasi yang dibaca asisten lokal. Jalankan setelah mengubah SKILL.md."""
import pathlib,shutil
r=pathlib.Path(__file__).resolve().parent.parent
for t in ('.agents/skills','.claude/skills'):
    shutil.copytree(r/'skill/video-tambang',r/t/'video-tambang',dirs_exist_ok=True); print('->',t)
shutil.make_archive(str(r/'dist/skill-video-tambang'),'zip',r/'skill','video-tambang'); print('-> dist/skill-video-tambang.zip')
