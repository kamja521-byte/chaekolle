// 탐색 화면(/explore): 위에 검색바와 테마 칩, 아래에 카드 그리드.
// 검색어와 테마는 주소의 ?q= 와 ?theme= 에서 읽습니다. 주소가 상태를 들고 있으니
// 새로고침해도, 주소를 복사해 다른 사람에게 보내도 같은 결과가 나옵니다.
// 화면은 고른 언어(브라우저에 저장)를 읽어야 해서 components/ExploreView.tsx("use client")에 있고,
// 이 파일은 Suspense 로 감싸기만 합니다. 거르는 계산은 lib/explore.ts 에 둡니다.
import { Suspense } from "react";
import { ExploreView } from "@/components/ExploreView";
import { LoadingText } from "@/components/LoadingText";

export default function ExplorePage() {
  return (
    // 주소(?q=, ?theme=)는 요청이 와야 알 수 있습니다. Next.js 16 은 그런 부분을 Suspense 로 감싸라고 합니다.
    <Suspense fallback={<LoadingText which="explore" />}>
      <ExploreView />
    </Suspense>
  );
}
