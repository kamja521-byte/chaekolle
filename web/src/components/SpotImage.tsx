"use client";

// 책방 사진. 주소가 없거나(null) 불러오기에 실패하면 테마 색의 "대체 그림"을 보여 줍니다.
// 아이콘 라이브러리를 새로 설치하지 않으려고, 아이콘 세 개는 SVG 로 직접 그립니다.
import { useState } from "react";
import { useText } from "@/hooks/useText";
import { pickFallbackTone, type FallbackTone } from "@/lib/fallback";

// 색은 globals.css 의 토큰(secondary · forest · primary · sand)만 씁니다. /10 같은 숫자는 투명도입니다.
const TONE_STYLE: Record<FallbackTone, string> = {
  sea: "bg-linear-to-br from-secondary/10 to-secondary/35 text-secondary",
  green: "bg-linear-to-br from-forest/10 to-forest/35 text-forest",
  sand: "bg-linear-to-br from-sand to-primary/30 text-primary",
};

function ToneIcon({ tone }: { tone: FallbackTone }) {
  const common = {
    width: 36,
    height: 36,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (tone === "sea") {
    // 물결
    return (
      <svg {...common}>
        <path d="M2 8c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
        <path d="M2 13c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
        <path d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
      </svg>
    );
  }
  if (tone === "green") {
    // 오름(산)
    return (
      <svg {...common}>
        <path d="M3 20 10 8l4 6 2-3 5 9Z" />
      </svg>
    );
  }
  // 해
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

type Props = {
  imageUrl: string | null;
  title: string;
  tags: readonly string[];
  className?: string; // 크기·비율은 부르는 쪽에서 정합니다
  size?: "card" | "hero"; // 사진이 없을 때 이름 글자 크기. 상세 화면의 큰 그림만 hero
};

const NAME_SIZE = { card: "text-lg", hero: "text-3xl md:text-5xl" } as const;

export function SpotImage({ imageUrl, title, tags, className = "", size = "card" }: Props) {
  // "어떤 주소가 실패했는지"를 기억해 두면, 주소가 바뀔 때 따로 초기화하지 않아도 됩니다.
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const { BRAND } = useText();

  if (imageUrl && failedUrl !== imageUrl) {
    return (
      // 사진 크기를 미리 알 수 없는 외부 주소도 받으려고 next/image 대신 img 를 씁니다.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageUrl}
        alt={title}
        loading="lazy"
        onError={() => setFailedUrl(imageUrl)}
        className={`object-cover ${className}`}
      />
    );
  }

  // 사진이 없을 때는 책방 이름을 크게 적어, 카드마다 같은 그림만 반복되지 않게 합니다.
  // 카드와 상세 화면은 그림 크기가 많이 달라서, 글자 크기는 size 로 두 가지만 둡니다.
  const tone = pickFallbackTone(tags);
  return (
    <div
      role="img"
      aria-label={`${title} (${BRAND.noPhoto})`}
      className={`flex flex-col items-center justify-center gap-3 p-4 text-center ${TONE_STYLE[tone]} ${className}`}
    >
      <ToneIcon tone={tone} />
      <span aria-hidden="true" className={`line-clamp-2 break-keep font-extrabold leading-tight ${NAME_SIZE[size]}`}>
        {title}
      </span>
    </div>
  );
}