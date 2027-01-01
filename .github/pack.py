"""Packs the finished website into l2t3-pack.zip for the StudyShelf app, with a small version file.

Run by .github/workflows/app-pack.yml after every change to the site."""
import hashlib
import json
import os
import subprocess
import zipfile

# The same file types the app accepts.
TYPES = {"html", "js", "css", "woff2", "woff", "ttf", "svg", "png", "jpg", "jpeg", "webp", "gif", "json", "ico"}


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, check=True, text=True).stdout


site = sorted(
    f for f in git("ls-files", "-z").split("\0")
    if f and not f.startswith(("source/", ".")) and f.rsplit(".", 1)[-1].lower() in TYPES
)
assert "assets/js/manifest.js" in site, "The lesson list is missing"

with zipfile.ZipFile("l2t3-pack.zip", "w", zipfile.ZIP_DEFLATED, compresslevel=9) as pack:
    for name in site:
        pack.write(name)

with open("l2t3-pack.zip", "rb") as f:
    sha256 = hashlib.sha256(f.read()).hexdigest()
info = {
    "commit": os.environ.get("GITHUB_SHA") or git("rev-parse", "HEAD").strip(),
    "sha256": sha256,
    "size": os.path.getsize("l2t3-pack.zip"),
    "files": len(site),
}
with open("l2t3-pack.json", "w") as f:
    json.dump(info, f)
print(info)
