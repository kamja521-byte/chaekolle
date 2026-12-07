// 관리자 "책방 추가 · 수정" 폼의 계산. 화면 없이 테스트하려고 순수 함수로 둡니다(bookstoreForm.test.ts).
// 폼은 모든 칸을 글자로 들고 있고, 서버로 보낼 때만 서버 모양(BookstoreBody)으로 바꿉니다.
import type { AdminBookstore, BookstoreBody, BookstoreMeta } from "./types";

export type BookstoreForm = {
  title: string;
  category: string;
  area: string;
  address: string;
  one_liner: string;
  overview: string;
  theme_tags: string[];
  indoor: boolean;
  image_url: string;
  image_credit: string;
  image_source_url: string;
  instagram_url: string;
};

// 비워 두면 "없음"(null)이 되는 칸. 수정할 때 비우면 서버에 "" 를 보내 지웁니다(docs/api.md).
const CLEARABLE = ["image_url", "image_credit", "image_source_url", "instagram_url"] as const;
const TEXTS = ["title", "category", "area", "address", "one_liner", "overview"] as const;

/** 새 책방 폼: 분류 · 지역은 첫 선택지로 채워 둡니다(빈 칸으로 보내면 서버가 422 를 내므로). */
export function emptyForm(meta: BookstoreMeta): BookstoreForm {
  return {
    title: "",
    category: meta.categories[0] ?? "",
    area: meta.areas[0] ?? "",
    address: "",
    one_liner: "",
    overview: "",
    theme_tags: [],
    indoor: true,
    image_url: "",
    image_credit: "",
    image_source_url: "",
    instagram_url: "",
  };
}

/** 고칠 책방을 폼 값으로. null 은 빈 글자로 바꿉니다. */
export function formFromBookstore(b: AdminBookstore): BookstoreForm {
  return {
    title: b.title,
    category: b.category,
    area: b.area,
    address: b.address,
    one_liner: b.one_liner,
    overview: b.overview,
    theme_tags: [...b.theme_tags],
    indoor: b.indoor,
    image_url: b.image_url ?? "",
    image_credit: b.image_credit ?? "",
    image_source_url: b.image_source_url ?? "",
    instagram_url: b.instagram_url ?? "",
  };
}

/** 보내기 전에 화면에서 먼저 막을 것. 나머지 검사는 서버가 합니다(같은 규칙을 두 곳에 쓰지 않으려고). */
export function formProblem(form: BookstoreForm): string | null {
  if (form.title.trim() === "") return "책방 이름을 적어 주세요.";
  if (form.theme_tags.length > 5) return "테마는 5개까지 고를 수 있어요.";
  return null;
}

/** 추가: 모든 칸을 보냅니다. 비운 칸은 null. */
export function createBody(form: BookstoreForm): BookstoreBody {
  const body: BookstoreBody = { theme_tags: form.theme_tags, indoor: form.indoor };
  for (const key of TEXTS) body[key] = form[key].trim();
  for (const key of CLEARABLE) body[key] = form[key].trim() || null;
  return body;
}

/**
 * 수정: 처음 값(before)과 달라진 칸만 보냅니다.
 * 왜 바뀐 칸만: 서버가 돌려준 사진 주소(http://서버/photos/...)를 그대로 다시 보내면 모양 검사에 걸리고,
 * 다른 관리자가 그사이 고친 칸을 덮어쓰지도 않게 하려는 것입니다.
 */
export function patchBody(before: BookstoreForm, after: BookstoreForm): BookstoreBody {
  const body: BookstoreBody = {};
  for (const key of TEXTS) if (after[key].trim() !== before[key].trim()) body[key] = after[key].trim();
  for (const key of CLEARABLE) if (after[key].trim() !== before[key].trim()) body[key] = after[key].trim(); // "" = 지우기
  if (after.indoor !== before.indoor) body.indoor = after.indoor;
  if (after.theme_tags.join("|") !== before.theme_tags.join("|")) body.theme_tags = after.theme_tags;
  return body;
}

/** 테마 칩을 눌렀을 때: 있으면 빼고 없으면 더합니다. */
export function toggleTag(tags: readonly string[], tag: string): string[] {
  return tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag];
}
