"""공공데이터 「제주특별자치도_관내_관광지데이터」를 우리 관광지 모양으로 바꿉니다.

자료(키 없이 받을 수 있는 파일 데이터, 이용허락범위 제한 없음):
  - 관광지 1,046곳   https://www.data.go.kr/data/15111742/fileData.do  → api/data/public/jeju_spots.csv
  - 관광지 사진 목록  https://www.data.go.kr/data/15111745/fileData.do  → api/data/public/jeju_spot_images.csv

이 파일은 원본 한 줄을 TourAPI 와 같은 모양(contentid · contenttypeid · title · mapx · mapy …)으로 바꿉니다.
그러면 뒤의 일(분류 · 지역 · 테마 태그 · 실내 판단)은 transform.py 의 to_spot_row 를 그대로 씁니다.

  DB 에 넣기:   python -m tools.sync_spots --public
  사진 받기:    python -m tools.public_spots --photos      (내 PC 에서. 사진 서버가 http 만 받습니다)
"""

import argparse
import csv
import re
import urllib.parse
import urllib.request
from pathlib import Path

API_DIR = Path(__file__).parent.parent
SPOTS_CSV = API_DIR / "data" / "public" / "jeju_spots.csv"
IMAGES_CSV = API_DIR / "data" / "public" / "jeju_spot_images.csv"
PHOTO_DIR = API_DIR / "static" / "photos" / "jeju"

SOURCE = "jeju_open"  # DB 의 source 값. 샘플(sample) · TourAPI(tourapi) 와 섞이지 않게 따로 둡니다
IMAGE_CREDIT = "제주특별자치도 · 공공데이터포털(이용허락범위 제한 없음)"
IMAGE_SOURCE_URL = "https://www.data.go.kr/data/15111745/fileData.do"

# 원본의 "관광지 분야" → TourAPI 콘텐츠 유형 번호. 여기에 없는 분야(자연 · 오름 · 문화유적 …)는 12(관광지)입니다.
TYPE_BY_FIELD = {"예술": "14", "박물관": "14", "시장": "38", "축제": "15", "축제/행사": "15"}
# 여행지가 아닌 분야는 받지 않습니다. "의료"는 피부과 · 한의원 같은 의료 관광 업체입니다.
SKIP_FIELDS = {"의료"}


def name_key(name: str) -> str:
    """이름을 비교할 때 쓰는 열쇠. 띄어쓰기와 괄호 속 별칭을 뺍니다. '다랑쉬오름(월랑봉)' → '다랑쉬오름'"""
    return re.sub(r"\s+", "", re.sub(r"\(.*?\)", "", name))


def read_csv(path: Path) -> list[dict]:
    with path.open(encoding="utf-8", newline="") as file:
        return list(csv.DictReader(file))


def photo_urls_by_name(image_rows: list[dict]) -> dict[str, list[str]]:
    """사진 목록 → {이름 열쇠: [사진 주소…]}. 파일 이름이 '성산일출봉_전경_001.jpg' 꼴이라 앞부분이 관광지 이름입니다.

    전경(멀리서 찍은 모습)을 먼저, 그다음 주요시설 · 관광지안내 순으로 놓습니다. 안내판 사진은 대표 사진으로 어울리지 않습니다.
    """
    order = {"전경": 0, "주요시설": 1}
    found: dict[str, list[tuple[int, str, str]]] = {}
    for row in image_rows:
        parts = row["관광지명"].rsplit("_", 2)
        if len(parts) != 3:
            continue
        name, kind, number = parts
        found.setdefault(name_key(name), []).append((order.get(kind.strip(), 2), number, row["관광지 이미지"]))
    return {key: [url for _, _, url in sorted(items)] for key, items in found.items()}


def local_photo(content_id: str) -> str | None:
    """우리 서버에 받아 둔 사진이 있으면 그 주소(/photos/jeju/J0001.jpg). 없으면 None."""
    return f"/photos/jeju/{content_id}.jpg" if (PHOTO_DIR / f"{content_id}.jpg").exists() else None


def coordinates_fit(row: dict) -> bool:
    """좌표가 주소와 맞는지 대강 확인합니다.

    원본에는 다른 곳의 좌표가 잘못 들어간 줄이 있습니다(예: 대정읍의 '추사유배길'에 추자도 좌표).
    위도 33.8 위쪽은 추자도뿐이라, 그 좌표인데 주소에 '추자'가 없으면 틀린 좌표로 보고 뺍니다.
    """
    try:
        lat, lng = float(row["위도"]), float(row["경도"])
    except ValueError:
        return False
    if not (33.1 < lat < 34.0 and 126.1 < lng < 127.0):  # 제주도와 추자도를 담는 네모 밖
        return False
    address = row["소재지도로명주소"] + row["소재지지번주소"]
    return lat < 33.8 or "추자" in address or not address.strip()


def to_raw(row: dict) -> dict | None:
    """원본 한 줄 → TourAPI 모양 한 건. 받지 않는 분야이거나 좌표가 주소와 어긋나면 None."""
    field = row["관광지 분야"].strip()
    if field in SKIP_FIELDS or not coordinates_fit(row):
        return None
    content_id = f"J{int(row['연번']):04d}"
    image = local_photo(content_id)
    return {
        "contentid": content_id,
        "contenttypeid": TYPE_BY_FIELD.get(field, "12"),
        "title": row["관광지명"].strip(),
        "addr1": (row["소재지도로명주소"] or row["소재지지번주소"]).strip(),
        "mapx": row["경도"],  # TourAPI 와 같게: mapx = 경도, mapy = 위도
        "mapy": row["위도"],
        # 원본은 쉼표 대신 가운뎃점(·)을 씁니다(CSV 의 쉼표와 헷갈리지 않게). 화면에서는 쉼표가 읽기 쉽습니다.
        "overview": row["관광지소개"].replace("· ", ", "),
        "firstimage": image or "",
        "image_credit": IMAGE_CREDIT if image else "",
        "image_source_url": IMAGE_SOURCE_URL if image else "",
    }


def load_public_spots(skip_names: set[str] = frozenset()) -> list[dict]:
    """공공데이터 관광지를 TourAPI 모양으로 돌려줍니다. skip_names(이름 열쇠)에 든 곳은 뺍니다(샘플과 겹치는 곳)."""
    items = [to_raw(row) for row in read_csv(SPOTS_CSV)]
    return [item for item in items if item and name_key(item["title"]) not in skip_names]


def download_photos(limit: int) -> int:
    """관광지마다 대표 사진 한 장을 api/static/photos/jeju/ 에 받습니다. 이미 받은 것은 건너뜁니다.

    사진 서버(api.brandcontents.or.kr)가 http 만 받아, 배포한 https 화면에 주소를 그대로 걸면 브라우저가 막습니다.
    그래서 우리 서버에 받아 두고 /photos/ 주소로 내줍니다.
    """
    urls = photo_urls_by_name(read_csv(IMAGES_CSV))
    PHOTO_DIR.mkdir(parents=True, exist_ok=True)
    saved = 0
    for item in load_public_spots():
        if saved >= limit:
            break
        target = PHOTO_DIR / f"{item['contentid']}.jpg"
        candidates = urls.get(name_key(item["title"]))
        if target.exists() or not candidates:
            continue
        url = urllib.parse.quote(candidates[0], safe=":/")  # 파일 이름에 한글이 들어 있습니다
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "jeju-hanbakwi"}), timeout=30) as response:
                target.write_bytes(response.read())
        except OSError as error:  # 한 장이 실패해도 나머지는 계속 받습니다
            print(f"  - {item['title']}: 받지 못함 ({error})")
            continue
        saved += 1
        print(f"  + {item['title']} → {target.name}")
    return saved


def main() -> int:
    parser = argparse.ArgumentParser(description="공공데이터 제주 관광지 살펴보기 · 사진 받기")
    parser.add_argument("--photos", action="store_true", help="관광지 사진을 api/static/photos/jeju/ 에 받습니다")
    parser.add_argument("--limit", type=int, default=100, help="이번에 받을 사진 수(기본 100)")
    args = parser.parse_args()

    items = load_public_spots()
    urls = photo_urls_by_name(read_csv(IMAGES_CSV))
    with_photo = sum(1 for item in items if name_key(item["title"]) in urls)
    print(f"공공데이터 관광지 {len(items)}곳 (사진 목록에 있는 곳 {with_photo}곳, 받아 둔 사진 {sum(1 for i in items if i['firstimage'])}장)")
    if args.photos:
        print(f"사진을 받았습니다: {download_photos(args.limit)}장")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
