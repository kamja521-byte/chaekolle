-- 005_topic_data.sql — 기업 주제 자료(외국인용 소개 · 술과 특산품 도감)
-- Supabase 대시보드 > SQL Editor 에 통째로 붙여 넣고 실행합니다. (여러 번 실행해도 안전)
-- 001 ~ 004 를 먼저 실행한 뒤에 실행합니다.
-- 표를 만든 다음, api 폴더에서 `python -m tools.sync_topics` 로 자료를 넣습니다.

-- 주제 하나에 한 줄. id 는 주제 이름(global, local), data 는 그 주제 자료 한 벌(json)입니다.
-- 주제마다 자료 모양이 다르고, 팀마다 내 주제로 바꿔 쓰기 때문에 칸을 쪼개지 않고 json 한 덩어리로 둡니다.
-- (모양 검사는 서버 테스트 api/tests/test_topics.py 가 맡습니다)
create table if not exists public.topic_data (
  id          text primary key,
  data        jsonb not null,
  updated_at  timestamptz not null default now()
);

-- 화면은 이 표를 직접 읽지 못합니다. 서버(service_role)만 읽고 씁니다.
alter table public.topic_data enable row level security;
revoke all on public.topic_data from anon, authenticated;
grant  all on public.topic_data to service_role;

-- PostgREST(Supabase 의 API)가 새 표를 바로 알아보게 합니다.
notify pgrst, 'reload schema';
