import shutil
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
site = root / "docs"
full = root / "full-source" / "dist"
lite = root / "lite"
if site.exists():
    shutil.rmtree(site)
if not (full / "index.html").is_file() or not (lite / "index.html").is_file():
    raise SystemExit("Expected both built website index files.")
shutil.copytree(full, site)
shutil.copytree(lite, site / "lite")
prefix = "/osnova-construction-sites"
old = "https://osnova-remont-stroy-demo.smears56projectatlas.chatgpt.site"
for path in site.rglob("*"):
    if path.suffix not in {".html", ".css", ".js", ".mjs"}:
        continue
    content = path.read_text(encoding="utf-8")
    content = content.replace(old, f"https://ilya33836-cpu.github.io{prefix}/")
    content = content.replace('name="robots" content="noindex,nofollow"', 'name="robots" content="index,follow"')
    if path.suffix == ".html":
        content = re.sub(r'((?:href|src|data-gallery)=["\'])/(?!/)', rf'\g<1>{prefix}/', content)
    elif path.suffix == ".css":
        content = content.replace("url(/", f"url({prefix}/").replace("url(\"/", f"url(\"{prefix}/")
    else:
        content = re.sub(r'(["`])/(?!/)', rf'\g<1>{prefix}/', content)
    path.write_text(content, encoding="utf-8")
(site / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: https://ilya33836-cpu.github.io{prefix}/sitemap/\n", encoding="utf-8")
print(f"Prepared full site and landing page under {site}")
