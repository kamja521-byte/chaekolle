// 책방 자료(sample-spots.ts)의 영어 · 일본어 · 중국어 글과, 그 글로 바꿔 주는 순수 함수들입니다.
// 번역은 Claude 가 2026-12-08 에 한국어 자료를 옮긴 것이고, 한국어 자료에 없는 내용은 더하지 않았습니다.
// 바꾸지 않는 것: 주소(지도 앱 · 택시에서 쓰려고 한국어 그대로), 테마 태그의 값(주소 ?theme= 의 열쇠라서 — 보이는 글만 tagLabel 로 바꿈).
// 이름은 외국어로 옮기되 한국어 이름을 title_ko 로 남겨, 상세 화면과 지도 검색에 씁니다.
import { MESSAGES } from "./messages";
import type { Lang } from "./i18n";
import type { Spot } from "./types";

type Foreign = Exclude<Lang, "ko">;
type SpotText = { title: string; one_liner: string; overview: string };
type Labels = Record<string, Record<Foreign, string>>;

// 소개 글 끝에 붙는 "방문 전 확인" 안내. 한국어 자료의 마지막 문장과 같은 뜻입니다.
const CHECK: Record<Foreign, string> = {
  en: " Please check the bookshop's social media or call before you visit to make sure it's open.",
  ja: "訪れる前に、本屋のSNSや電話で営業しているか必ず確認してください。",
  zh: "前往前请务必通过书店的社交媒体或电话确认是否营业。",
};

// 책방 번호(id) → 언어별 이름 · 한 줄 소개 · 소개 글. 이름과 한 줄 소개는 서버의 api/data/course_i18n.json 과 같게 맞춥니다.
const SPOT_TEXT: Record<number, Record<Foreign, SpotText>> = {
  1: {
    en: { title: "Sosimhan Bookstore", one_liner: "Neighborhood bookshop in Jongdal-ri, Gujwa-eup", overview: "A neighborhood bookshop in Jongdal-ri, Gujwa-eup, on the east side of Jeju. According to Bookshop Map (bookshopmap.com), it is open every day 10:00–18:00." },
    ja: { title: "ソシムハン書店", one_liner: "旧左邑終達里の町の本屋", overview: "済州東部・旧左邑終達里にある町の本屋です。本屋地図（bookshopmap.com）によると、営業時間は毎日10:00〜18:00です。" },
    zh: { title: "小心书店", one_liner: "旧左邑终达里的社区书店", overview: "位于济州东部旧左邑终达里的社区书店。据书店地图（bookshopmap.com）显示，营业时间为每天10:00~18:00。" },
  },
  2: {
    en: { title: "Labas Books", one_liner: "Neighborhood bookshop in Wimi-ri, Namwon-eup", overview: "A bookshop in Wimi-ri, Namwon-eup, Seogwipo. According to Bookshop Map, it is open Thursday to Tuesday 11:00–18:00 and closed on Wednesdays." },
    ja: { title: "ラバブックス", one_liner: "南元邑為美里の町の本屋", overview: "西帰浦市南元邑為美里にある本屋です。本屋地図によると、木曜〜火曜の11:00〜18:00に営業し、水曜定休です。" },
    zh: { title: "Labas Books", one_liner: "南元邑为美里的社区书店", overview: "位于西归浦市南元邑为美里的书店。据书店地图显示，周四至周二11:00~18:00营业，周三休息。" },
  },
  3: {
    en: { title: "Eotteon Baram", one_liner: "Picture-book shop in Sagye-ri, Andeok-myeon", overview: "A picture-book shop in Sagye-ri, Andeok-myeon, Seogwipo. According to Bookshop Map, it is open Tuesday to Saturday 12:00–18:00 and closed on Sundays and Mondays." },
    ja: { title: "オットンパラム", one_liner: "安徳面沙渓里の絵本の本屋", overview: "西帰浦市安徳面沙渓里にある絵本の本屋です。本屋地図によると、火曜〜土曜の12:00〜18:00に営業し、日曜・月曜定休です。" },
    zh: { title: "Eotteon Baram 绘本书店", one_liner: "安德面沙溪里的绘本书店", overview: "位于西归浦市安德面沙溪里的绘本书店。据书店地图显示，周二至周六12:00~18:00营业，周日、周一休息。" },
  },
  4: {
    en: { title: "Sai Seoga", one_liner: "Book café and book stay on Ijungseop-ro", overview: "A book café and book stay on Ijungseop-ro in downtown Seogwipo. According to Bookshop Map, it is open Tuesday to Sunday 10:00–18:00 and closed on Mondays." },
    ja: { title: "サイソガ", one_liner: "李仲燮路のブックカフェ兼ブックステイ", overview: "西帰浦市内の李仲燮路にあるブックカフェ兼ブックステイです。本屋地図によると、火曜〜日曜の10:00〜18:00に営業し、月曜定休です。" },
    zh: { title: "Sai Seoga", one_liner: "李仲燮路的书咖兼书宿", overview: "位于西归浦市区李仲燮路的书咖兼书宿。据书店地图显示，周二至周日10:00~18:00营业，周一休息。" },
  },
  5: {
    en: { title: "Manchun Bookstore", one_liner: "White shop No. 1 and red-brick shop No. 2 in Hamdeok", overview: "A bookshop in Hamdeok, Jocheon-eup, Jeju City. Shop No. 1 in a white building and shop No. 2 in a red-brick building are close to each other. According to Bookshop Map, it is open every day 11:00–18:00." },
    ja: { title: "晩春（マンチュン）書店", one_liner: "咸徳の白い1号店と赤レンガの2号店", overview: "済州市朝天邑咸徳にある本屋です。白い建物の1号店と赤レンガの建物の2号店が近くにあります。本屋地図によると、営業時間は毎日11:00〜18:00です。" },
    zh: { title: "晚春书店", one_liner: "咸德的白色1号店和红砖2号店", overview: "位于济州市朝天邑咸德的书店。白色建筑的1号店和红砖建筑的2号店离得很近。据书店地图显示，营业时间为每天11:00~18:00。" },
  },
  6: {
    en: { title: "Bookshop Mago", one_liner: "Neighborhood bookshop in Sehwa-ri, Gujwa-eup", overview: "A bookshop in Sehwa-ri, Gujwa-eup, on the east side of Jeju. According to Bookshop Map, it is open Wednesday to Sunday 11:00–18:00 and closed on Mondays and Tuesdays." },
    ja: { title: "本屋マゴ", one_liner: "旧左邑細花里の町の本屋", overview: "済州東部・旧左邑細花里にある本屋です。本屋地図によると、水曜〜日曜の11:00〜18:00に営業し、月曜・火曜定休です。" },
    zh: { title: "Mago 书店", one_liner: "旧左邑细花里的社区书店", overview: "位于济州东部旧左邑细花里的书店。据书店地图显示，周三至周日11:00~18:00营业，周一、周二休息。" },
  },
  7: {
    en: { title: "Book Time", one_liner: "Bookshop that moved to Wimi-ri, Namwon-eup", overview: "A bookshop that moved in 2020 from Seohong-dong, Seogwipo, to Wimijungang-ro in Namwon-eup. According to Bookshop Map, it is open Tuesday to Sunday 10:00–19:00 and closed on Mondays." },
    ja: { title: "ブックタイム", one_liner: "南元邑為美里に移ってきた本屋", overview: "2020年に西帰浦市西烘洞から南元邑為美中央路へ移った本屋です。本屋地図によると、火曜〜日曜の10:00〜19:00に営業し、月曜定休です。" },
    zh: { title: "Book Time", one_liner: "搬到南元邑为美里的书店", overview: "2020年从西归浦市西烘洞搬到南元邑为美中央路的书店。据书店地图显示，周二至周日10:00~19:00营业，周一休息。" },
  },
  8: {
    en: { title: "Bookshop Sorisomun", one_liner: "Bookshop with separate rooms in Jeoji-ri, Hangyeong-myeon", overview: "A bookshop in Jeoji-ri, Hangyeong-myeon, on the west side of Jeju. It moved here from Sangmyeong-ri, and is described as a space divided into several rooms, with a seat for copying out books by hand." },
    ja: { title: "本屋ソリソムン", one_liner: "翰京面楮旨里の、部屋に分かれた本屋", overview: "済州西部・翰京面楮旨里にある本屋です。上明里から今の場所に移り、いくつもの部屋に分かれた空間に書き写しの席があると紹介されています。" },
    zh: { title: "Sorisomun 书店", one_liner: "翰京面楮旨里分成多个房间的书店", overview: "位于济州西部翰京面楮旨里的书店。从上明里搬到了现在的地方，据介绍，店内分成几个房间，还设有抄书的座位。" },
  },
  9: {
    en: { title: "Rural Bookshop Wandukong", one_liner: "Rural bookshop in Hwasun-ri, Andeok-myeon", overview: "A bookshop in Hwasun-ri, Andeok-myeon, Seogwipo. According to Bookshop Map, it is open Monday to Saturday 10:00–20:00 and closed on Sundays." },
    ja: { title: "農村本屋ワンドゥコン", one_liner: "安徳面和順里の農村の本屋", overview: "西帰浦市安徳面和順里にある本屋です。本屋地図によると、月曜〜土曜の10:00〜20:00に営業し、日曜定休です。" },
    zh: { title: "农村书店 豌豆", one_liner: "安德面和顺里的农村书店", overview: "位于西归浦市安德面和顺里的书店。据书店地图显示，周一至周六10:00~20:00营业，周日休息。" },
  },
  10: {
    en: { title: "Another Page", one_liner: "Independent bookshop in Daejeong-eup", overview: "An independent bookshop in Daejeong-eup, Seogwipo. According to its introduction page, it is open Monday to Saturday 10:00–19:00 and Sunday 10:00–18:30, and closed on Thursdays." },
    ja: { title: "アナザーページ", one_liner: "大静邑の独立書店", overview: "西帰浦市大静邑にある独立書店です。紹介ページによると、月曜〜土曜は10:00〜19:00、日曜は10:00〜18:30に営業し、木曜定休です。" },
    zh: { title: "Another Page", one_liner: "大静邑的独立书店", overview: "位于西归浦市大静邑的独立书店。据介绍页面显示，周一至周六10:00~19:00、周日10:00~18:30营业，周四休息。" },
  },
};

const AREAS: Labels = {
  제주시: { en: "Jeju City", ja: "済州市", zh: "济州市" },
  서귀포시: { en: "Seogwipo City", ja: "西帰浦市", zh: "西归浦市" },
};

const CATEGORIES: Labels = {
  독립서점: { en: "Independent bookshop", ja: "独立書店", zh: "独立书店" },
  그림책방: { en: "Picture-book shop", ja: "絵本の本屋", zh: "绘本书店" },
  북카페: { en: "Book café", ja: "ブックカフェ", zh: "书咖" },
};

const TAGS: Labels = {
  독립서점: { en: "Independent", ja: "独立書店", zh: "独立书店" },
  그림책: { en: "Picture books", ja: "絵本", zh: "绘本" },
  북카페: { en: "Book café", ja: "ブックカフェ", zh: "书咖" },
  북스테이: { en: "Book stay", ja: "ブックステイ", zh: "书宿" },
};

// 지역 화면의 동네 이름(lib/region.ts 의 townOf 가 주소에서 뽑는 값)
const TOWNS: Labels = {
  구좌읍: { en: "Gujwa-eup", ja: "旧左邑", zh: "旧左邑" },
  남원읍: { en: "Namwon-eup", ja: "南元邑", zh: "南元邑" },
  안덕면: { en: "Andeok-myeon", ja: "安徳面", zh: "安德面" },
  서귀동: { en: "Seogwi-dong", ja: "西帰洞", zh: "西归洞" },
  조천읍: { en: "Jocheon-eup", ja: "朝天邑", zh: "朝天邑" },
  한경면: { en: "Hangyeong-myeon", ja: "翰京面", zh: "翰京面" },
  대정읍: { en: "Daejeong-eup", ja: "大静邑", zh: "大静邑" },
};

// 표에 없는 값(새로 더한 책방 · 태그)은 한국어 그대로 보여 줍니다. 빈칸보다 낫기 때문입니다.
function label(table: Labels, value: string, lang: Lang): string {
  return lang === "ko" ? value : (table[value]?.[lang] ?? value);
}

export const tagLabel = (tag: string, lang: Lang) => label(TAGS, tag, lang);
export const townLabel = (town: string, lang: Lang) => label(TOWNS, town, lang);

/** 책방 하나를 lang 으로. 한국어면 그대로 돌려주고, 번역이 없는 칸은 한국어로 둡니다. */
export function localizeSpot(spot: Spot, lang: Lang): Spot {
  if (lang === "ko") return spot;
  const text = SPOT_TEXT[spot.id]?.[lang];
  const title = text?.title ?? spot.title;
  // "○○ 제공" 출처는 그 언어의 말투로 바꿉니다(EN: Courtesy of …). 다른 모양의 출처는 그대로 둡니다.
  const owner = spot.image_credit?.match(/^(.+) 제공$/)?.[1];
  const credit = owner ? MESSAGES[lang].BRAND.photoCreditOf(owner === spot.title ? title : owner) : spot.image_credit;
  return {
    ...spot,
    title,
    one_liner: text?.one_liner ?? spot.one_liner,
    overview: text ? text.overview + CHECK[lang] : spot.overview,
    category: label(CATEGORIES, spot.category, lang),
    area: label(AREAS, spot.area, lang),
    image_credit: credit,
    title_ko: spot.title,
    area_ko: spot.area,
  };
}

export function localizeSpots(spots: readonly Spot[], lang: Lang): Spot[] {
  return spots.map((spot) => localizeSpot(spot, lang));
}
