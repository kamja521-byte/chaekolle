// 사진이 없을 때 보여 줄 대체 그림의 색 계열을 태그로 고릅니다(docs/design.md 의 대체 그림 규칙).
// 바다·폭포 = 틸, 오름·숲 = 초록, 그 밖 = 오렌지·모래. 바다와 오름이 함께 있으면 바다를 먼저 봅니다.
// 태그가 "바다 보이는", "오름 근처"처럼 말이 붙어 있어도 알아보도록, 같은지 대신 "들어 있는지"로 봅니다.
export type FallbackTone = "sea" | "green" | "sand";

const SEA_WORDS = ["바다", "폭포"];
const GREEN_WORDS = ["오름", "숲"];

function hasWord(tags: readonly string[], words: readonly string[]): boolean {
  return tags.some((tag) => words.some((word) => tag.includes(word)));
}

export function pickFallbackTone(tags: readonly string[]): FallbackTone {
  if (hasWord(tags, SEA_WORDS)) return "sea";
  if (hasWord(tags, GREEN_WORDS)) return "green";
  return "sand";
}