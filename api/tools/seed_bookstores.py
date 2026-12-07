"""책올레 책방 10곳 넣기: api/data/bookstores.json 을 관리자 주소(POST /admin/bookstores)로 넣습니다.

DB 를 직접 건드리지 않고 서버의 주소만 씁니다. 그래서 서버의 검사(선택지 · 주소 모양)를 그대로 거칩니다.
책방이 이미 하나라도 있으면 넣지 않습니다(두 번 실행해도 같은 책방이 두 번 들어가지 않게).

api 폴더에서 실행합니다. (서버가 켜져 있고, 토큰 주인의 이메일이 ADMIN_EMAILS 에 있어야 합니다)

  python -m tools.seed_bookstores --token local-dev-token        로컬 Docker DB 일 때
  python -m tools.seed_bookstores --token <관리자 액세스 토큰>    진짜 Supabase 일 때
"""

import argparse
import json
import sys
from pathlib import Path

import httpx

DATA = Path(__file__).parent.parent / "data" / "bookstores.json"


def main() -> int:
    parser = argparse.ArgumentParser(description="책방 10곳 넣기")
    parser.add_argument("--api", default="http://localhost:8000", help="서버 주소")
    parser.add_argument("--token", required=True, help="관리자 로그인 토큰 (로컬 Docker DB 는 local-dev-token)")
    args = parser.parse_args()

    client = httpx.Client(base_url=args.api.rstrip("/"), headers={"Authorization": f"Bearer {args.token}"}, timeout=10)
    first = client.get("/admin/bookstores", params={"size": 1})
    if first.status_code != 200:
        print(f"관리자 주소를 쓸 수 없습니다({first.status_code}): {first.text}")
        return 1
    if first.json()["total"]:
        print(f"이미 책방이 {first.json()['total']}곳 있어 넣지 않습니다.")
        return 0

    rows = json.loads(DATA.read_text(encoding="utf-8"))
    for row in rows:
        response = client.post("/admin/bookstores", json=row)
        if response.status_code != 201:
            print(f"'{row['title']}' 넣기 실패({response.status_code}): {response.text}")
            return 1
        print(f"넣음: {response.json()['id']}번 {row['title']}")
    print(f"책방 {len(rows)}곳을 넣었습니다.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
