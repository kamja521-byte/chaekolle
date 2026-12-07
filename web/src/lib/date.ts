// 서버가 준 시각(ISO 글자)을 "12월 7일 15:20" 처럼 짧게. 서버는 UTC 로 주므로 제주(서울) 시각으로 바꿉니다.
export function shortDateTime(iso: string | null): string {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}
