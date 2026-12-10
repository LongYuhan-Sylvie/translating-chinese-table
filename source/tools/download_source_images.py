import hashlib
import json
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "data" / "source-images.json"
TARGET_DIR = ROOT / "assets" / "images" / "catalog"
USER_AGENT = "ChineseTableCorpus/1.0 (course project; image credit shown)"


def main():
    TARGET_DIR.mkdir(parents=True, exist_ok=True)
    records = json.loads(SOURCE.read_text(encoding="utf-8"))

    def download(name, record):
        if not record["url"].startswith("http"):
            return name, record, True, "local"
        destination = TARGET_DIR / f"{hashlib.sha1(name.encode('utf-8')).hexdigest()[:12]}.jpg"
        try:
            request = urllib.request.Request(record["url"], headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(request, timeout=30) as response:
                payload = response.read()
            if not payload.startswith(b"\xff\xd8"):
                raise ValueError("response is not a JPEG image")
            destination.write_bytes(payload)
            record["url"] = str(destination.relative_to(ROOT))
            return name, record, True, record["url"]
        except Exception as error:
            return name, record, False, str(error)

    with ThreadPoolExecutor(max_workers=6) as executor:
        futures = [
            executor.submit(download, name, record)
            for name, record in records.items()
        ]
        for future in as_completed(futures):
            name, record, success, detail = future.result()
            records[name] = record
            print(f"{'saved' if success else 'failed'} {name}: {detail}")
    SOURCE.write_text(
        json.dumps(records, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
