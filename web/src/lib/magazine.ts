// 매거진 화면의 계산. 화면 없이 테스트할 수 있게 순수 함수로 뺐습니다.
import type { Spot } from "./types";

export type ThemeShelf = { theme: string; spots: Spot[] };

/** 맨 위 큰 사진(표지)에 쓸 곳. 사진이 있는 곳을 먼저 고르고, 하나도 없으면 첫 곳, 목록이 비면 null. */
export function pickCover(spots: Spot[]): Spot | null {
  return spots.find((s) => s.image_url) ?? spots[0] ?? null;
}

/**
 * 테마마다 "선반" 한 줄을 만듭니다. 표지로 쓴 곳(coverId)은 빼서 같은 사진이 두 번 나오지 않게 하고,
 * 사진이 있는 곳을 앞에 둡니다(잡지는 사진이 먼저 눈에 들어와야 하니까요). 곳이 없는 테마는 줄을 만들지 않습니다.
 */
export function shelvesByTheme(spots: Spot[], themes: string[], perShelf: number, coverId: number | null = null): ThemeShelf[] {
  const shelves: ThemeShelf[] = [];
  for (const theme of themes) {
    const inTheme = spots.filter((s) => s.id !== coverId && s.theme_tags.includes(theme));
    // sort 는 같은 값끼리 원래 순서를 지키므로, 사진 유무만 앞뒤로 갈립니다.
    const withPhotoFirst = [...inTheme].sort((a, b) => Number(!a.image_url) - Number(!b.image_url));
    if (withPhotoFirst.length > 0) shelves.push({ theme, spots: withPhotoFirst.slice(0, perShelf) });
  }
  return shelves;
}
