// 서버(FastAPI)와 통하는 유일한 문입니다. 화면은 fetch 를 직접 부르지 않고 여기 함수만 씁니다.
// 주소 · 응답 모양은 docs/api.md 의 "책올레 책방"을 따릅니다.
import { adminListQuery } from "./adminQuery";
import { detailText } from "./errorDetail";
import type { Lang } from "./i18n";
import type { AdminBookstore, AdminBookstorePage, AdminFilter, BookstoreBody, BookstoreCourse, BookstoreMeta, Me } from "./types";

// 비어 있으면 내 PC 의 서버(localhost:8000)를 부릅니다. 배포할 때는 서버 주소를 넣습니다(web/.env.local.example).
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

/** 서버가 오류를 돌려줬을 때(또는 서버에 닿지 못했을 때) 던지는 오류. */
export class ApiError extends Error {
  status: number; // 서버에 닿지 못했으면 0
  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** 화면에 보여 줄 오류 문구 */
export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return "알 수 없는 오류가 났어요. 잠시 뒤 다시 시도해 주세요.";
}

const STATUS_TEXT: Record<number, string> = {
  401: "로그인이 필요해요. 다시 로그인해 주세요.",
  403: "관리자만 쓸 수 있어요.",
  404: "찾을 수 없어요. 그사이 지워졌을 수 있어요.",
};

// 모든 요청이 지나가는 한 곳. token 이 있으면 Authorization 헤더를 붙입니다.
async function request<T>(path: string, options: { method?: string; body?: unknown; token?: string | null } = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    // 서버가 꺼져 있거나 주소가 틀리면 fetch 자체가 실패합니다.
    throw new ApiError(0, "서버에 연결할 수 없어요. 서버가 켜져 있는지 확인해 주세요.");
  }
  if (response.status === 204) return undefined as T;
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, detailText(data) ?? STATUS_TEXT[response.status] ?? "서버에서 오류가 났어요.");
  }
  return data as T;
}

// ---------------------------------------------------------------- 로그인 · 선택지

export const getMe = (token: string) => request<Me>("/me", { token });
export const getBookstoreMeta = () => request<BookstoreMeta>("/bookstores/meta");

// ---------------------------------------------------------------- 하루 코스

// lang 이 ko 가 아니면 서버가 미리 적어 둔 번역으로 이름 · 설명을 돌려줍니다(docs/api.md "GET /courses").
export const getCourses = (lang: Lang = "ko") => request<BookstoreCourse[]>(`/courses?lang=${lang}`);

// ---------------------------------------------------------------- 관리자 책방

export const adminListBookstores = (token: string, filter: AdminFilter, cursor: number | null) =>
  request<AdminBookstorePage>(`/admin/bookstores${adminListQuery(filter, cursor)}`, { token });

export const adminAddBookstore = (token: string, body: BookstoreBody) =>
  request<AdminBookstore>("/admin/bookstores", { method: "POST", body, token });

export const adminUpdateBookstore = (token: string, id: number, body: BookstoreBody) =>
  request<AdminBookstore>(`/admin/bookstores/${id}`, { method: "PATCH", body, token });

export const adminDeleteBookstore = (token: string, id: number) =>
  request<void>(`/admin/bookstores/${id}`, { method: "DELETE", token });
