// Supabase 는 "구글 로그인"에만 씁니다. 데이터는 전부 서버(api)를 거칩니다(AGENTS.md).
// 여기 쓰는 공개 키(anon)는 비밀이 아닙니다. 책방 표는 RLS 로 막혀 있어 이 키로는 읽지도 쓰지도 못합니다.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** 설정 값이 둘 다 있으면 true. 없으면 관리자 화면이 "로그인 설정이 아직 없어요"를 보여 줍니다. */
export const supabaseConfigured = Boolean(url && anonKey);

let client: SupabaseClient | null = null;

/** 브라우저에서만 부르세요. 설정이 비어 있으면 null. */
export function getSupabase(): SupabaseClient | null {
  if (!url || !anonKey) return null;
  client ??= createClient(url, anonKey);
  return client;
}
