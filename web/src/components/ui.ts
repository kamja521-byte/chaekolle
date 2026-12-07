// 여러 화면에서 되풀이하는 Tailwind 클래스 묶음. 버튼 · 입력칸 모양을 바꾸려면 여기만 고치세요.
// 색 · 모서리는 globals.css 의 토큰(primary · line · sand · pill · card)만 씁니다.

const base =
  "inline-flex items-center justify-center gap-2 rounded-pill px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const btnPrimary = `${base} bg-primary text-surface hover:bg-primary-dark`;
export const btnOutline = `${base} border border-line bg-surface text-ink hover:bg-sand`;

/** 표 안처럼 좁은 곳에 쓰는 작은 테두리 버튼 */
export const btnSmall =
  "inline-flex min-h-9 shrink-0 items-center justify-center rounded-pill border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-50";

export const card = "rounded-card border border-line bg-surface";

export const inputClass =
  "w-full rounded-pill border border-line bg-surface px-4 py-2.5 text-sm placeholder:text-muted focus:border-primary focus:outline-none";

export const textareaClass =
  "w-full rounded-card border border-line bg-surface px-4 py-2.5 text-sm placeholder:text-muted focus:border-primary focus:outline-none";

/** 테마 칩. selected 면 주황색으로 채워집니다. */
export function chip(selected: boolean) {
  return `inline-flex items-center rounded-pill border px-3 py-1.5 text-sm font-medium transition-colors ${
    selected ? "border-primary bg-primary text-surface" : "border-line bg-surface text-ink hover:border-primary"
  }`;
}
