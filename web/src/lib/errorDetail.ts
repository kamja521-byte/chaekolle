// 서버 오류 본문을 화면에 보일 한 줄로 바꾸는 순수 함수입니다.
// 서버(FastAPI)의 오류는 두 모양입니다.
//   1) 직접 낸 오류: { "detail": "먼저 숨긴 책방만 삭제할 수 있습니다." }
//   2) 입력값 검증 오류(422): { "detail": [ { "loc": ["body", "instagram_url"], "msg": "..." }, ... ] }
// 2)를 그냥 버리면 관리자가 어느 칸이 틀렸는지 알 수 없어서, 칸 이름을 한국어로 바꿔 모아 보여 줍니다.

/** 서버가 쓰는 칸 이름 → 폼에 보이는 이름 */
const FIELD_LABELS: Record<string, string> = {
  title: "이름",
  category: "분류",
  area: "지역",
  address: "주소",
  one_liner: "한 줄 소개",
  overview: "소개 글",
  theme_tags: "테마",
  indoor: "실내 여부",
  image_url: "사진 주소",
  image_credit: "사진 출처",
  image_source_url: "사진 원본 주소",
  instagram_url: "인스타그램 주소",
};

type ValidationItem = { loc?: unknown; msg?: unknown };

// 서버의 영어 검증 문구 중 자주 나오는 것을 쉬운 말로. (정규식이 그대로 보이면 무엇이 틀렸는지 알기 어려워서)
function friendly(msg: string): string {
  if (msg.startsWith("String should match pattern")) return "주소 모양이 맞지 않아요";
  if (msg.startsWith("String should have at most")) return "글자가 너무 길어요";
  if (msg.startsWith("String should have at least")) return "비어 있으면 안 돼요";
  return msg;
}

function itemText(item: ValidationItem): string | null {
  if (typeof item?.msg !== "string") return null;
  // loc 은 ["body", "title"] 처럼 오고 마지막이 칸 이름입니다. (["body", "theme_tags", 0] 처럼 숫자가 붙기도 해서 글자만 고릅니다)
  const names = Array.isArray(item.loc) ? item.loc.filter((part): part is string => typeof part === "string") : [];
  const field = names[names.length - 1];
  if (!field || field === "body") return friendly(item.msg);
  return `${FIELD_LABELS[field] ?? field}: ${friendly(item.msg)}`;
}

/** 오류 본문에서 보여 줄 글자를 꺼냅니다. 모양을 알 수 없으면 null(→ 부르는 쪽이 기본 문구를 씀). */
export function detailText(data: unknown): string | null {
  const detail = (data as { detail?: unknown } | null)?.detail;
  if (typeof detail === "string") return detail;
  if (!Array.isArray(detail)) return null;
  const parts = detail.map((item) => itemText(item as ValidationItem)).filter((text): text is string => text !== null);
  return parts.length > 0 ? `입력값을 확인해 주세요 — ${parts.join(" / ")}` : null;
}
