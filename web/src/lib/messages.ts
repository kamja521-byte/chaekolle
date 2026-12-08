// 언어별 화면 문구를 한데 모읍니다. 화면은 이것을 직접 쓰지 않고 hooks/useText.ts 의 useText() 를 씁니다.
import { KO, type Messages } from "./brand";
import { EN } from "./brand.en";
import { JA } from "./brand.ja";
import { ZH } from "./brand.zh";
import type { Lang } from "./i18n";

export const MESSAGES: Record<Lang, Messages> = { ko: KO, en: EN, ja: JA, zh: ZH };
