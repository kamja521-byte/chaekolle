"use client";

// 이야기 화면(/story): 책방마다 소개 글을 읽기 좋게 한 줄로 늘어놓습니다.
// 한 줄 소개를 제목처럼, 소개 글을 본문으로 쓰고, 끝에 상세 화면으로 가는 링크를 둡니다.
// 새 글을 지어내지 않고 데이터에 있는 소개 글만 씁니다.
import Link from "next/link";
import { SpotImage } from "@/components/SpotImage";
import { useLang } from "@/hooks/useLang";
import { useText } from "@/hooks/useText";
import { SAMPLE_SPOTS } from "@/lib/sample-spots";
import { localizeSpots } from "@/lib/spot-i18n";

export default function StoryPage() {
  const lang = useLang();
  const { STORY } = useText();
  // 소개 글이 비어 있는 곳은 읽을 이야기가 없어서 뺍니다.
  const STORIES = localizeSpots(SAMPLE_SPOTS, lang).filter((spot) => spot.overview.trim() !== "");
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-extrabold md:text-3xl">{STORY.title}</h1>
        <p className="text-muted">{STORY.lead}</p>
      </header>

      {STORIES.length === 0 ? (
        <p className="rounded-card border border-line bg-surface p-8 text-center text-muted">{STORY.empty}</p>
      ) : (
        <ul className="space-y-4">
          {STORIES.map((spot) => (
            <li key={spot.id}>
              <article className="flex flex-col gap-4 overflow-hidden rounded-card border border-line bg-surface sm:flex-row">
                <SpotImage
                  imageUrl={spot.image_url}
                  title={spot.title}
                  tags={spot.theme_tags}
                  className="aspect-4/3 w-full sm:w-48 sm:shrink-0"
                />
                <div className="space-y-2 px-5 pb-5 sm:py-5 sm:pl-0">
                  <p className="text-xs text-muted">
                    {spot.title} <span aria-hidden="true">·</span> {spot.area}
                  </p>
                  <h2 className="text-lg font-bold">{spot.one_liner}</h2>
                  <p className="leading-relaxed">{spot.overview}</p>
                  <Link
                    href={`/spots/${spot.id}`}
                    className="inline-block text-sm font-semibold text-secondary underline-offset-4 hover:underline"
                  >
                    {STORY.more}
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
