-- 005_bookstores.sql — 책올레 책방 표 (관리자 화면에서 추가 · 수정 · 숨김 · 삭제)
-- Supabase 대시보드 > SQL Editor 에 통째로 붙여 넣고 실행합니다. (여러 번 실행해도 안전)
-- 001 ~ 004 를 먼저 실행한 뒤에 실행합니다.
--
-- 관광지(spots)와 따로 둡니다. 책방에는 인스타그램 주소처럼 관광지에 없는 칸이 있고,
-- 분류 · 테마도 책방만의 것이라, 한 표에 섞으면 관광지 쪽 규칙(편의 시설 빼기 등)과 엉킵니다.

create table if not exists public.bookstores (
  id                bigint generated always as identity primary key,
  title             text not null,
  category          text not null,                 -- 독립서점 · 그림책방 · 북카페 · 북스테이 (api/constants.py)
  area              text not null,                 -- 제주시 · 서귀포시
  address           text not null default '',
  lat               double precision,
  lng               double precision,
  image_url         text,                          -- https://... 또는 서버 사진 폴더의 /photos/...
  image_credit      text,                          -- 사진 출처(누가 찍었는지)
  image_source_url  text,
  overview          text not null default '',
  one_liner         text not null default '',
  theme_tags        text[] not null default '{}',
  indoor            boolean not null default true,
  instagram_url     text,
  hidden            boolean not null default false, -- 문을 닫았거나 잠시 내릴 때. 지우지 않고 숨깁니다
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- 고칠 때마다 updated_at 을 지금 시각으로 바꿉니다(관리자 목록에서 "언제 고쳤는지" 보이게).
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists bookstores_touch on public.bookstores;
create trigger bookstores_touch
  before update on public.bookstores
  for each row execute function public.touch_updated_at();

-- 화면은 이 표를 직접 읽지 못합니다. 서버(service_role)만 읽고 씁니다. (AGENTS.md: 데이터는 반드시 api 를 거쳐서)
alter table public.bookstores enable row level security;
revoke all on public.bookstores from anon, authenticated;
grant  all on public.bookstores to service_role;

-- PostgREST(Supabase 의 API)가 새 표를 바로 알아보게 합니다.
notify pgrst, 'reload schema';
