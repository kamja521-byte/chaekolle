// 서버가 번역하지 않는 값(한국어 열쇠)의 보이는 이름. 웹의 web/src/lib/spot-i18n.ts 의 TAGS · TOWNS 와 같습니다.
// 테마 태그는 거르는 열쇠라서, 동네는 한국어 주소에서 뽑아서 한국어로 남아 있습니다.

import 'lang.dart';

typedef _Labels = Map<String, Map<AppLang, String>>;

const _Labels _tags = {
  '독립서점': {AppLang.en: 'Independent', AppLang.ja: '独立書店', AppLang.zh: '独立书店'},
  '그림책': {AppLang.en: 'Picture books', AppLang.ja: '絵本', AppLang.zh: '绘本'},
  '북카페': {AppLang.en: 'Book café', AppLang.ja: 'ブックカフェ', AppLang.zh: '书咖'},
  '북스테이': {AppLang.en: 'Book stay', AppLang.ja: 'ブックステイ', AppLang.zh: '书宿'},
};

const _Labels _towns = {
  '구좌읍': {AppLang.en: 'Gujwa-eup', AppLang.ja: '旧左邑', AppLang.zh: '旧左邑'},
  '남원읍': {AppLang.en: 'Namwon-eup', AppLang.ja: '南元邑', AppLang.zh: '南元邑'},
  '안덕면': {AppLang.en: 'Andeok-myeon', AppLang.ja: '安徳面', AppLang.zh: '安德面'},
  '서귀동': {AppLang.en: 'Seogwi-dong', AppLang.ja: '西帰洞', AppLang.zh: '西归洞'},
  '조천읍': {AppLang.en: 'Jocheon-eup', AppLang.ja: '朝天邑', AppLang.zh: '朝天邑'},
  '한경면': {AppLang.en: 'Hangyeong-myeon', AppLang.ja: '翰京面', AppLang.zh: '翰京面'},
  '대정읍': {AppLang.en: 'Daejeong-eup', AppLang.ja: '大静邑', AppLang.zh: '大静邑'},
};

// 표에 없는 값(새로 더한 책방 · 태그)은 한국어 그대로 보여 줍니다. 빈칸보다 낫기 때문입니다.
String _label(_Labels table, String value, AppLang lang) => table[value]?[lang] ?? value;

String tagLabel(String tag, AppLang lang) => _label(_tags, tag, lang);
String townLabel(String town, AppLang lang) => _label(_towns, town, lang);
