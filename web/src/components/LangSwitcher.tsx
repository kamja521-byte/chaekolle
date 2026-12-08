"use client";

// 화면 언어 고르기. 머리줄 오른쪽에 늘 보입니다(좁은 화면에서도).
// 고른 언어는 hooks/useLang.ts 가 브라우저에 남깁니다.
import { setLang, useLang } from "@/hooks/useLang";
import { useText } from "@/hooks/useText";
import { LANG_NAMES, LANGS, parseLang } from "@/lib/i18n";

export function LangSwitcher() {
  const lang = useLang();
  const { BRAND } = useText();
  return (
    <select
      aria-label={BRAND.langLabel}
      value={lang}
      onChange={(event) => setLang(parseLang(event.target.value))}
      className="rounded-pill border border-line bg-surface px-3 py-1.5 text-sm font-semibold text-ink"
    >
      {LANGS.map((option) => (
        <option key={option} value={option}>
          {LANG_NAMES[option]}
        </option>
      ))}
    </select>
  );
}
