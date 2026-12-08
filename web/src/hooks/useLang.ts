"use client";

// 지금 고른 화면 언어. 브라우저(localStorage)에 남겨 두고, 바꾸면 이 훅을 쓰는 모든 화면이 함께 바뀝니다.
// 서버에서 미리 그릴 때는 브라우저 저장소를 볼 수 없어 한국어로 그리고, 브라우저에서 고른 언어로 다시 그립니다.
// (useSyncExternalStore 의 세 번째 값이 "서버에서 그릴 때의 값"이라, 두 그림이 달라도 오류가 나지 않습니다)
import { useSyncExternalStore } from "react";
import { HTML_LANG, parseLang, type Lang } from "@/lib/i18n";

const KEY = "lang";
const EVENT = "lang-change"; // 같은 탭 안의 다른 화면에 "바뀌었다"고 알리는 신호

function read(): Lang {
  try {
    return parseLang(window.localStorage.getItem(KEY));
  } catch {
    return "ko"; // 저장소를 막아 둔 브라우저(사생활 보호 모드 등)
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange); // 다른 탭에서 바꾼 경우
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function setLang(lang: Lang) {
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {
    // 저장하지 못해도 이번 화면은 바꿉니다. 다음에 오면 한국어로 보입니다.
  }
  document.documentElement.lang = HTML_LANG[lang];
  window.dispatchEvent(new Event(EVENT));
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "ko");
}
