"use client";

// 책방 카드 한 장. 사진(또는 대체 그림) → 분류·지역과 실내/실외 → 이름 → 한 줄 소개.
// 카드 전체가 링크라서 어디를 눌러도 상세 화면(/spots/번호)으로 갑니다.
import Link from "next/link";
import { useText } from "@/hooks/useText";
import type { Spot } from "@/lib/types";
import { SpotImage } from "./SpotImage";

type Props = {
  spot: Spot;
  className?: string; // 폭은 부르는 쪽에서 정합니다(가로 스크롤 줄, 격자 등)
};

// spot 은 이미 지금 언어로 바뀐 것(lib/spot-i18n.ts 의 localizeSpot)을 받습니다.
export function SpotCard({ spot, className = "" }: Props) {
  const { BRAND } = useText();
  return (
    <article className={`overflow-hidden rounded-card border border-line bg-surface ${className}`}>
      <Link href={`/spots/${spot.id}`} className="block transition-colors hover:bg-sand">
        <SpotImage imageUrl={spot.image_url} title={spot.title} tags={spot.theme_tags} className="aspect-4/3 w-full" />
        <div className="space-y-1.5 p-4">
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="whitespace-nowrap">
              {spot.category} <span aria-hidden="true">·</span> {spot.area}
            </span>
            <span className="ml-auto whitespace-nowrap rounded-pill bg-secondary/10 px-2.5 py-0.5 font-semibold text-secondary">
              {spot.indoor ? BRAND.indoor : BRAND.outdoor}
            </span>
          </div>
          <h3 className="font-bold">{spot.title}</h3>
          <p className="line-clamp-2 text-sm text-muted">{spot.one_liner}</p>
        </div>
      </Link>
    </article>
  );
}