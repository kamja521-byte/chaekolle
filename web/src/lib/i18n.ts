// 화면 언어. 한국어가 기본이고 영어 · 일본어 · 중국어(간체)를 고를 수 있습니다.
// 번역은 실행할 때 AI 로 만들지 않고 미리 적어 둔 글(brand.*.ts, spot-i18n.ts, 서버의 course_i18n.json)을 씁니다.
// 고른 언어는 브라우저(localStorage)에 남겨 다음에 와도 그대로 보이게 합니다(hooks/useLang.ts).
export const LANGS = ["ko", "en", "ja", "zh"] as const;
export type Lang = (typeof LANGS)[number];

/** 언어 고르기 칸에 보이는 이름. 그 언어를 읽는 사람이 알아보게 각자의 말로 적습니다. */
export const LANG_NAMES: Record<Lang, string> = { ko: "한국어", en: "English", ja: "日本語", zh: "中文" };

/** <html lang="…"> 에 넣는 값. 중국어는 간체로 적었다고 알려 줍니다(화면 읽기 프로그램 · 글꼴 선택에 쓰임). */
export const HTML_LANG: Record<Lang, string> = { ko: "ko", en: "en", ja: "ja", zh: "zh-Hans" };

/** 저장된 글자가 정해 둔 언어가 아니면(옛 값, 손으로 고친 값) 한국어로 돌아갑니다. */
export function parseLang(value: string | null | undefined): Lang {
  return LANGS.find((lang) => lang === value) ?? "ko";
}
