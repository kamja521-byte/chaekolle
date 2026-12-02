"""병원 · 약국을 공공데이터(건강보험심사평가원)에서 골라 편의 시설 샘플에 넣습니다.

자료: 「건강보험심사평가원_전국 병의원 및 약국 현황」 https://www.data.go.kr/data/15051059/fileData.do
      (공공누리 제1유형: 출처를 밝히면 자유롭게 씀). 키 없이 받는 파일 데이터입니다.
      전국 파일(20MB)에서 제주만, 필요한 열만 남겨 api/data/public/hira_jeju_*.csv 로 두었습니다.

실행(api 폴더):  python -m tools.public_places
결과: api/data/sample_places.json 의 병원 · 약국을 이 자료로 바꿉니다. 넣을 때는  python -m tools.sync_spots --places

왜 바꾸나: 공개 지도(OpenStreetMap)는 누구나 고치는 자료라 문 닫은 곳이 섞일 수 있습니다.
          병원 · 약국은 나라에 신고된 목록이 있으니 그것을 씁니다.
"""

import csv
import hashlib
import json
import re
from pathlib import Path

from tools.make_sample_places import clean_name, pick_evenly
from transform import area_by_position

API_DIR = Path(__file__).parent.parent
OUT = API_DIR / "data" / "sample_places.json"
SOURCE = "hira"  # DB 의 source 값. 공개 지도(osm)에서 온 줄과 구분합니다
FILES = {"병원": API_DIR / "data" / "public" / "hira_jeju_hospitals.csv",
         "약국": API_DIR / "data" / "public" / "hira_jeju_pharmacies.csv"}
COUNT = {"병원": 18, "약국": 20}  # 예전 공개 지도 샘플과 같은 수
# 여행자가 찾아갈 만한 종류와 먼저 고르는 순서(작을수록 먼저). 여기에 없는 종류(요양병원 · 치과 · 보건진료소 …)는 고르지 않습니다.
RANK_BY_KIND = {"종합병원": 0, "병원": 1, "보건소": 1, "의원": 2, "약국": 2}


def read_rows(category: str) -> list[dict]:
    with FILES[category].open(encoding="utf-8", newline="") as file:
        return list(csv.DictReader(file))


def short_name(name: str) -> str:
    """신고된 정식 이름을 화면에 보일 이름으로 줄입니다.

    '의료법인 중앙의료재단 중앙병원' → '중앙병원',  '제주특별자치도 서귀포의료원' → '서귀포의료원'
    """
    name = re.sub(r"^(의료법인|재단법인|사회복지법인)\s+\S+\s+", "", clean_name(name))
    return re.sub(r"^제주특별자치도\s*", "", name).strip()


def to_place(row: dict, category: str) -> dict | None:
    """원본 한 줄 → 편의 시설 한 곳(make_sample_places 와 같은 모양). 고르지 않는 종류거나 좌표가 없으면 None."""
    kind = row["종별코드명"]
    if kind not in RANK_BY_KIND:
        return None
    try:
        lng, lat = float(row["좌표(X)"]), float(row["좌표(Y)"])  # 심평원 자료는 X = 경도, Y = 위도
    except ValueError:
        return None
    title = short_name(row["요양기관명"])
    # 원본의 기관 번호는 암호처럼 길어 이름과 주소로 짧은 번호를 만듭니다. 같은 곳은 다시 돌려도 같은 번호라 DB 에 한 줄만 남습니다.
    key = hashlib.sha1(f"{row['요양기관명']}|{row['주소']}".encode()).hexdigest()[:12]
    return {
        "id": f"hira-{key}",
        "source": SOURCE,
        "title": title,
        "category": category,
        "area": area_by_position(lat, lng),
        "address": row["주소"].strip(),
        "lat": round(lat, 6),
        "lng": round(lng, 6),
        "phone": row["전화번호"].strip(),
        "rank": RANK_BY_KIND[kind],
    }


def pick(category: str) -> list[dict]:
    candidates = [place for place in (to_place(row, category) for row in read_rows(category)) if place]
    return [{k: v for k, v in place.items() if k != "rank"} for place in pick_evenly(candidates, COUNT[category])]


def merge(existing: list[dict], new_places: list[dict]) -> list[dict]:
    """기존 목록에서 병원 · 약국을 빼고 새로 고른 것을 넣습니다. 다른 분류(숙소 · 편의점 …)는 그대로 둡니다."""
    return [place for place in existing if place["category"] not in COUNT] + new_places


def main() -> int:
    picked = [place for category in COUNT for place in pick(category)]
    existing = json.loads(OUT.read_text(encoding="utf-8"))
    places = merge(existing, picked)
    OUT.write_text(json.dumps(places, ensure_ascii=False, indent=1), encoding="utf-8")
    for category in COUNT:
        print(f"- {category}: {sum(1 for p in picked if p['category'] == category)}곳 (심평원 자료)")
    print(f"만들었어요: {OUT} · 전체 {len(places)}곳")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
