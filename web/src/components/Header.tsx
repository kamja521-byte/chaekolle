"use client";

// 맨 위 머리줄과 메뉴. design.md 규칙대로 넓은 화면은 상단 메뉴, 768px 미만은 하단 탭으로 보여 줍니다.
// 지금 있는 주소를 알아야 선택된 메뉴를 칠할 수 있어서 "use client" 로 만듭니다.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND, NAV_ITEMS } from "@/lib/brand";

export function Header() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <Link href="/" className="text-xl font-extrabold text-primary">
            {BRAND.name}
          </Link>

          {/* 넓은 화면(768px 이상)에서만 보이는 상단 메뉴 */}
          <nav aria-label="주 메뉴" className="hidden gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-pill px-4 py-2 font-semibold transition-colors ${
                  isActive(item.href) ? "bg-primary text-surface" : "text-ink hover:bg-sand"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* 좁은 화면(768px 미만)에서만 보이는 하단 탭 */}
      <nav
        aria-label="하단 탭"
        className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-4 border-t border-line bg-surface md:hidden"
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`py-3 text-center text-sm font-semibold ${
              isActive(item.href) ? "text-primary" : "text-muted"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}