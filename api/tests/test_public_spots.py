"""공공데이터 제주 관광지를 우리 관광지 모양으로 바꾸는 부분."""

from tools import public_spots
from tools.public_spots import TYPE_BY_FIELD, load_public_spots, name_key, photo_urls_by_name, to_raw
from tools.sync_spots import load_sample, to_rows

ROW = {
    "연번": "7",
    "관광지명": "다랑쉬오름(월랑봉)",
    "관광지 분야": "오름",
    "소재지도로명주소": "",
    "소재지지번주소": "제주특별자치도 제주시 구좌읍 세화리 산6",
    "위도": "33.4778",
    "경도": "126.8211",
    "관광지소개": "오름의 여왕이라 불립니다· 정상에서 성산일출봉이 보입니다.",
}


def test_name_key_ignores_spaces_and_aliases():
    assert name_key("다랑쉬오름(월랑봉)") == "다랑쉬오름"
    assert name_key("감수굴 밭담길") == "감수굴밭담길"


def test_row_becomes_tourapi_shape():
    raw = to_raw(ROW)
    assert raw["contentid"] == "J0007"
    assert raw["contenttypeid"] == "12"
    assert raw["addr1"].startswith("제주특별자치도 제주시 구좌읍")  # 도로명이 없으면 지번 주소
    assert (raw["mapx"], raw["mapy"]) == ("126.8211", "33.4778")
    assert "불립니다, 정상" in raw["overview"]  # 가운뎃점을 쉼표로


def test_fields_map_to_our_categories():
    assert to_raw({**ROW, "관광지 분야": "예술"})["contenttypeid"] == "14"
    assert to_raw({**ROW, "관광지 분야": "시장"})["contenttypeid"] == "38"
    assert to_raw({**ROW, "관광지 분야": "축제/행사"})["contenttypeid"] == "15"
    assert to_raw({**ROW, "관광지 분야": "의료"}) is None  # 여행지가 아니라 받지 않음
    assert set(TYPE_BY_FIELD.values()) <= {"12", "14", "15", "28", "38", "39"}


def test_coordinates_that_do_not_fit_the_address_are_dropped():
    """원본에서 실제로 본 잘못: 대정읍 주소에 추자도 좌표. 추자도 주소의 추자도 좌표는 그대로 둡니다."""
    wrong = {**ROW, "소재지지번주소": "서귀포시 대정읍 보성리", "위도": "33.964085", "경도": "126.295525"}
    chuja = {**wrong, "소재지지번주소": "제주특별자치도 제주시 추자면 대서리"}
    assert to_raw(wrong) is None
    assert to_raw(chuja) is not None
    assert to_raw({**ROW, "위도": "", "경도": ""}) is None
    assert to_raw({**ROW, "위도": "37.5", "경도": "127.0"}) is None  # 제주 밖


def test_photo_only_when_file_is_on_our_server(tmp_path, monkeypatch):
    monkeypatch.setattr(public_spots, "PHOTO_DIR", tmp_path)
    assert to_raw(ROW)["firstimage"] == "" and to_raw(ROW)["image_credit"] == ""
    (tmp_path / "J0007.jpg").write_bytes(b"jpg")
    raw = to_raw(ROW)
    assert raw["firstimage"] == "/photos/jeju/J0007.jpg"
    assert "공공데이터포털" in raw["image_credit"] and raw["image_source_url"].startswith("https://www.data.go.kr/")


def test_wide_view_photo_comes_first():
    rows = [
        {"관광지명": "성산일출봉_관광지안내_001.jpg", "관광지 이미지": "http://x/안내.jpg"},
        {"관광지명": "성산일출봉_전경_002.jpg", "관광지 이미지": "http://x/전경2.jpg"},
        {"관광지명": "성산일출봉_전경_001.jpg", "관광지 이미지": "http://x/전경1.jpg"},
        {"관광지명": "이름만.jpg", "관광지 이미지": "http://x/버림.jpg"},
    ]
    assert photo_urls_by_name(rows) == {"성산일출봉": ["http://x/전경1.jpg", "http://x/전경2.jpg", "http://x/안내.jpg"]}


def test_real_file_converts_and_skips_sample_names():
    """저장소에 든 실제 공공데이터 파일 전체를 돌려 봅니다. 모든 곳이 좌표를 갖고, 샘플과 겹치는 곳은 빠져야 합니다."""
    sample_names = {name_key(item["title"]) for item in load_sample()}
    items = load_public_spots(skip_names=sample_names)
    rows, skipped = to_rows(items, source="jeju_open")
    assert len(rows) > 900 and skipped == 0
    assert not {name_key(row["title"]) for row in rows} & sample_names
    assert len({row["source_id"] for row in rows}) == len(rows)  # 번호가 겹치지 않음
    assert all(33.1 < row["lat"] < 34.0 and 126.1 < row["lng"] < 127.0 for row in rows)  # 모두 제주(추자도 포함) 안
