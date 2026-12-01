"use client";

// 제주 매거진: 큰 표지 사진 한 장 → 테마마다 한 줄씩 "선반". 여행 잡지처럼 사진을 먼저 보고 고르게 합니다.
// 참고한 디자인: 큰 사진 + 짧은 문구의 표지(여행 매거진), 테마별로 묶은 카드 줄(숙소·체험 예약 사이트).
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SpotCard } from "@/components/SpotCard";
import { SpotImage } from "@/components/SpotImage";
import { Empty, ErrorBox, Loading } from "@/components/States";
import { btnPrimary } from "@/components/ui";
import { buildQuery } from "@/lib/format";
import { MAGAZINE } from "@/lib/brand";
import { useMagazine } from "@/hooks/useMagazine";

export default function MagazinePage() {
  const magazine = useMagazine();

  if (magazine.loading) return <Loading />;
  if (magazine.error) return <ErrorBox message={magazine.error} onRetry={magazine.reload} />;
  const { cover, shelves } = magazine.data!;
  if (!cover) return <Empty title="아직 소개할 곳이 없어요" hint="관광지 데이터를 먼저 넣어 주세요." />;

  return (
    <div className="space-y-10">
      {/* 표지: 사진 위에 어두운 그라데이션을 깔아 흰 글자가 어떤 사진에서도 읽히게 합니다. */}
      <section className="relative overflow-hidden rounded-card">
        <SpotImage imageUrl={cover.image_url} title={cover.title} tags={cover.theme_tags} className="aspect-4/5 w-full sm:aspect-video" />
        <div className="absolute inset-0 flex flex-col justify-end gap-3 bg-linear-to-t from-black/75 via-black/20 to-transparent p-6 text-white md:p-10">
          <p className="text-xs font-semibold tracking-widest uppercase opacity-90">{MAGAZINE.issue}</p>
          <h1 className="text-3xl font-extrabold md:text-5xl">{cover.title}</h1>
          <p className="max-w-xl text-sm opacity-90 md:text-base">{cover.one_liner}</p>
          <Link href={`/spots/${cover.id}`} className={`${btnPrimary} self-start`}>
            {MAGAZINE.coverCta} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <header className="space-y-1">
        <h2 className="text-2xl font-extrabold">{MAGAZINE.title}</h2>
        <p className="text-muted">{MAGAZINE.lead}</p>
      </header>

      {shelves.length === 0 && <Empty title="테마로 묶을 곳이 아직 없어요" />}
      {shelves.map((shelf, index) => (
        <section key={shelf.theme} aria-label={shelf.theme} className="space-y-3 border-t border-line pt-6">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-xl font-bold">
              {/* 잡지의 꼭지 번호처럼 01, 02 … 를 붙입니다. */}
              <span className="mr-2 text-primary">{String(index + 1).padStart(2, "0")}</span>
              {shelf.theme}
            </h3>
            <Link href={`/explore${buildQuery({ theme: shelf.theme })}`} className="shrink-0 text-sm font-semibold text-secondary">
              모두 보기
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {shelf.spots.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
