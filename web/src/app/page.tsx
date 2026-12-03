// 첫 화면(/): 인사와 한 줄 소개 → 알약 검색창 → 테마 칩.
// 이 파일은 부품을 늘어놓기만 하고, 문구는 brand.ts, 동작은 components/ 에 둡니다.
import { SearchBar } from "@/components/SearchBar";
import { ThemeChips } from "@/components/ThemeChips";
import { BRAND, THEMES } from "@/lib/brand";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-extrabold md:text-4xl">{BRAND.greeting}</h1>
        <p className="text-muted">{BRAND.intro}</p>
      </section>

      <SearchBar />

      <section aria-label="테마" className="space-y-3">
        <h2 className="text-lg font-bold">{BRAND.themeTitle}</h2>
        <ThemeChips themes={THEMES} />
      </section>
    </div>
  );
}