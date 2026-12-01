#!/usr/bin/env python3

import json
from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"


def main():
    manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
    if manifest.get("manifest_version") != 3:
        raise ValueError("The extension must use Manifest V3")

    files = {
        ROOT / "manifest.json",
        ROOT / "content.js",
        ROOT / "styles.css",
        ROOT / "LICENSE",
    }

    for content_script in manifest["content_scripts"]:
        for name in [*content_script.get("js", []), *content_script.get("css", [])]:
            files.add(ROOT / name)

    files.update(ROOT / name for name in manifest.get("icons", {}).values())
    files.update(ROOT / name for name in manifest.get("action", {}).get("default_icon", {}).values())
    files.update(path for path in (ROOT / "vendor").rglob("*") if path.is_file())

    missing = [path.relative_to(ROOT).as_posix() for path in files if not path.is_file()]
    if missing:
        raise FileNotFoundError(f"Missing runtime assets: {', '.join(sorted(missing))}")

    DIST.mkdir(exist_ok=True)
    output = DIST / f"latex-for-x-{manifest['version']}.zip"

    with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for path in sorted(files, key=lambda item: item.as_posix()):
            name = path.relative_to(ROOT).as_posix()
            info = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o100644 << 16
            archive.writestr(info, path.read_bytes(), compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)

    with zipfile.ZipFile(output) as archive:
        if archive.testzip() is not None:
            raise ValueError("The generated ZIP failed its integrity check")

    size = output.stat().st_size / (1024 * 1024)
    print(f"Created {output.relative_to(ROOT)} with {len(files)} files ({size:.2f} MiB)")


if __name__ == "__main__":
    main()
