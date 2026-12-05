import os
import shutil
from pathlib import Path

root = Path(__file__).resolve().parents[1]
site = root / "site"
full = root / "full-source" / "dist"
lite = root / "lite"
if site.exists():
    shutil.rmtree(site)
if not (full / "index.html").is_file() or not (lite / "index.html").is_file():
    raise SystemExit("Expected both built website index files.")
shutil.copytree(full, site)
shutil.copytree(lite, site / "lite")
repo = os.environ["GITHUB_REPOSITORY"]
owner, name = repo.split("/", 1)
base = f"https://{owner}.github.io/{name}/"
old = "https://osnova-remont-stroy-demo.smears56projectatlas.chatgpt.site"
for path in site.rglob("*.html"):
    content = path.read_text(encoding="utf-8")
    content = content.replace(old, base).replace('name="robots" content="noindex,nofollow"', 'name="robots" content="index,follow"')
    path.write_text(content, encoding="utf-8")
(site / "robots.txt").write_text("User-agent: *\nAllow: /\n", encoding="utf-8")
print(f"Prepared full site and landing page under {site}")
