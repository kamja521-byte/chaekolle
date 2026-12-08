// 책방 상세 화면(/spots/번호).
// 순서: 큰 사진(또는 대체 그림) → 분류·지역·실내/실외 → 제목 → 한 줄 소개 → 태그 → 소개 글 → 주소.
// 태그를 누르면 그 테마로 거른 탐색 화면(/explore?theme=…)으로 갑니다.
// 화면 내용은 고른 언어(브라우저에 저장)를 읽어야 해서 components/SpotView.tsx("use client")에 있습니다.
// 이 파일은 미리 만들 번호를 알려 주고(generateStaticParams), 주소의 번호를 넘기기만 합니다.
import { Suspense } from "react";
import { LoadingText } from "@/components/LoadingText";
import { SpotView } from "@/components/SpotView";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";

type Params = Promise<{ id: string }>;

// 지금 있는 번호들을 미리 알려 주면, 빌드할 때 그 화면들을 미리 만들어 둡니다.
// 없는 번호(/spots/9999)는 요청이 올 때 만들어지고, 아래의 "찾을 수 없어요"가 보입니다.
// (이것이 없으면 공통 헤더가 주소를 읽는 부분 때문에 npm run build 가 실패합니다)
export function generateStaticParams() {
  return SAMPLE_SPOTS.map((spot) => ({ id: String(spot.id) }));
}

export default function SpotPage({ params }: { params: Params }) {
  return (
    // 주소의 번호는 요청이 와야 알 수 있어서, 탐색 화면처럼 Suspense 로 감쌉니다.
    <Suspense fallback={<LoadingText which="spot" />}>
      <SpotLoader params={params} />
    </Suspense>
  );
}

async function SpotLoader({ params }: { params: Params }) {
  const { id } = await params;
  return <SpotView id={id} />;
}
