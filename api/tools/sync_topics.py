"""기업 주제 자료(외국인용 소개 · 술과 특산품 도감)를 DB 의 topic_data 표에 넣는 도구.

api 폴더에서 실행합니다. (먼저 supabase/migrations/005_topic_data.sql 로 표를 만들어 둡니다)

  python -m tools.sync_topics              data/topic_global.json · data/topic_local.json 을 DB 에 넣기
  python -m tools.sync_topics --dry-run    DB 에 넣지 않고 무엇을 넣을지만 보기

같은 주제가 이미 있으면 통째로 바꿉니다. 그래서 파일을 고친 뒤 몇 번이고 다시 실행해도 됩니다.
내 주제로 바꿀 때: data 폴더의 두 파일을 내 자료로 고친 뒤(테스트가 빠진 값을 알려 줍니다) 이 도구를 다시 실행합니다.
"""

import argparse
import sys

from services.topics import TOPIC_FILES, load_data


def sync(repo) -> list[str]:
    """모든 주제 파일을 DB 에 넣고, 넣은 주제 이름을 돌려줍니다."""
    for topic_id, file_name in TOPIC_FILES.items():
        repo.upsert_topic_data(topic_id, load_data(file_name))
    return list(TOPIC_FILES)


def main() -> int:
    parser = argparse.ArgumentParser(description="기업 주제 자료를 DB 에 넣습니다.")
    parser.add_argument("--dry-run", action="store_true", help="DB 에 넣지 않고 무엇을 넣을지만 봅니다")
    args = parser.parse_args()

    if args.dry_run:
        for topic_id, file_name in TOPIC_FILES.items():
            data = load_data(file_name)
            print(f"{topic_id:7} ← data/{file_name}  ({', '.join(data)})")
        return 0

    from repo import (
        get_repo,  # --dry-run 은 .env 없이도 되게, DB 연결은 여기서 만듭니다
    )

    repo = get_repo()
    names = sync(repo)
    print(f"넣었습니다: {', '.join(names)}")
    print(f"지금 DB 에 있는 주제: {', '.join(repo.list_topic_ids())}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
