"""책길 포트폴리오(발표 자료) 다섯 장을 만듭니다. → docs/presentation.pptx

실행(저장소 맨 위 폴더에서):  python docs/make_slides.py
필요한 것: pip install python-pptx

글은 저장소에 있는 것(README.md, web/src/lib/brand.ts, 서버 코드)만 옮겼습니다.
저장소에 없는 내용은 "○○" 로 비워 두었으니, 발표 전에 직접 채우세요.
색은 web/src/app/globals.css 의 브랜드 토큰과 같은 값입니다. (색을 바꾸면 여기 COLORS 도 함께)
"""

from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.dml import MSO_LINE
from pptx.enum.shapes import MSO_CONNECTOR, MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

OUT = Path(__file__).parent / "presentation.pptx"

# globals.css 의 @theme 토큰
COLORS = {
    "primary": RGBColor(0xA6, 0x3F, 0x27),       # 책등 벽돌색
    "primary_dark": RGBColor(0x82, 0x30, 0x1D),
    "secondary": RGBColor(0x2F, 0x6A, 0x4F),     # 책방 초록
    "ink": RGBColor(0x2B, 0x25, 0x22),           # 먹색
    "muted": RGBColor(0x6B, 0x72, 0x80),
    "line": RGBColor(0xE7, 0xE2, 0xDA),
    "sand": RGBColor(0xFB, 0xF8, 0xF1),          # 종이색
    "white": RGBColor(0xFF, 0xFF, 0xFF),
}
# 한글이 윈도우 파워포인트에서 바로 보이도록 기본 설치된 글꼴을 씁니다.
FONT = "맑은 고딕"
BLANK = "○○"

# brand.ts 의 BRAND · HOME 에서 옮긴 문구
NAME = "책길"
TAGLINE = "동네 책방을 잇는 제주 여행"
GREETING = "오늘은 어느 책방에 들를까요?"

# 웹 배포 주소와 그 주소로 가는 QR 그림 (docs/make_qr.py 가 만듦)
WEB_URL = "https://chaekolle.vercel.app"
QR_IMAGE = Path(__file__).parent / "qr.png"


# ---------- 작은 도우미 ----------

def style_run(run, size, color, bold=False):
    font = run.font
    font.size = Pt(size)
    font.bold = bold
    font.color.rgb = color
    font.name = FONT
    # font.name 은 영문 글꼴만 바꿉니다. 한글(동아시아) 글꼴은 ea 칸을 따로 적어야 합니다.
    rpr = run._r.get_or_add_rPr()
    ea = rpr.find(qn("a:ea"))
    if ea is None:
        ea = rpr.makeelement(qn("a:ea"), {})
        rpr.append(ea)
    ea.set("typeface", FONT)


def add_text(slide, x, y, w, h, lines, size=18, color=None, bold=False, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP):
    """lines: 글 한 줄씩. 한 줄을 (글, 굵게?, 색) 으로 주면 그 줄만 다르게 꾸밉니다."""
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    frame = box.text_frame
    frame.word_wrap = True
    frame.vertical_anchor = anchor
    frame.margin_left = frame.margin_right = 0
    for i, line in enumerate(lines):
        text, line_bold, line_color = (line, bold, color) if isinstance(line, str) else line
        para = frame.paragraphs[0] if i == 0 else frame.add_paragraph()
        para.alignment = align
        para.space_after = Pt(8)
        style_run(para.add_run(), size, line_color or COLORS["ink"], line_bold)
        para.runs[0].text = text
    return box


def add_card(slide, x, y, w, h, fill, line=None, dashed=False):
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    card.adjustments[0] = 0.08
    card.fill.solid()
    card.fill.fore_color.rgb = fill
    if line is None:
        card.line.fill.background()
    else:
        card.line.color.rgb = line
        card.line.width = Pt(1.5)
        if dashed:
            card.line.dash_style = MSO_LINE.DASH
    card.shadow.inherit = False
    return card


def label_in(shape, text, size, color, bold=True):
    """도형 가운데에 짧은 글을 넣습니다."""
    frame = shape.text_frame
    frame.word_wrap = True
    frame.vertical_anchor = MSO_ANCHOR.MIDDLE
    # 줄마다 문단을 따로 만들어야 모든 줄이 가운데 정렬됩니다.
    for i, line in enumerate(text.split("\n")):
        para = frame.paragraphs[0] if i == 0 else frame.add_paragraph()
        para.alignment = PP_ALIGN.CENTER
        run = para.add_run()
        run.text = line
        style_run(run, size, color, bold)


def add_badge(slide, x, y, number, fill):
    """번호 동그라미 — 세 장에 되풀이해 쓰는 표시입니다."""
    circle = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x), Inches(y), Inches(0.6), Inches(0.6))
    circle.fill.solid()
    circle.fill.fore_color.rgb = fill
    circle.line.fill.background()
    label_in(circle, str(number), 18, COLORS["white"])


def add_arrow(slide, x1, y1, x2, y2):
    arrow = slide.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    arrow.line.color.rgb = COLORS["muted"]
    arrow.line.width = Pt(2)
    # 끝에 화살촉을 붙입니다. (python-pptx 에 기능이 없어 XML 로 직접)
    ln = arrow.line._get_or_add_ln()
    tail = ln.makeelement(qn("a:tailEnd"), {"type": "triangle", "w": "med", "len": "med"})
    ln.append(tail)


def new_slide(prs, background):
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # 빈 화면
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = background
    return slide


def add_title(slide, text, color=None):
    # 모든 내용 장의 제목은 같은 자리 · 같은 크기
    add_text(slide, 0.7, 0.5, 11.9, 0.9, [text], size=36, color=color or COLORS["ink"], bold=True)


# ---------- 다섯 장 ----------

def slide_1_title(prs):
    slide = new_slide(prs, COLORS["primary"])
    add_text(slide, 0.9, 2.0, 11.5, 1.6, [NAME], size=88, color=COLORS["white"], bold=True)
    add_text(slide, 0.9, 3.7, 11.5, 0.8, [TAGLINE], size=30, color=COLORS["white"])
    add_text(slide, 0.9, 4.6, 11.5, 0.6, [f"“{GREETING}”"], size=20, color=COLORS["line"])
    add_text(slide, 0.9, 6.4, 11.5, 0.5, [f"발표자 {BLANK}"], size=16, color=COLORS["line"])
    slide.notes_slide.notes_text_frame.text = "서비스 이름과 한 줄 소개. 문구는 web/src/lib/brand.ts 와 같습니다."


def slide_2_problem(prs):
    slide = new_slide(prs, COLORS["sand"])
    add_title(slide, "누구의 어떤 불편인가")
    cards = [
        ("누구", "제주를 찾는 여행자", COLORS["secondary"]),
        ("어떤 불편", BLANK, COLORS["primary"]),
        ("그래서", "동네 책방을 잇는 하루 코스", COLORS["primary_dark"]),
    ]
    for i, (head, body, color) in enumerate(cards):
        x = 0.7 + i * 4.05
        add_card(slide, x, 2.0, 3.75, 3.2, COLORS["white"], line=COLORS["line"])
        add_badge(slide, x + 0.35, 2.35, i + 1, color)
        add_text(slide, x + 0.35, 3.15, 3.1, 0.5, [head], size=16, color=COLORS["muted"], bold=True)
        add_text(slide, x + 0.35, 3.7, 3.1, 1.7, [body], size=22, color=COLORS["ink"], bold=True)
    add_text(slide, 0.7, 5.6, 11.9, 0.5, [f"근거 자료(설문 · 인터뷰 · 숫자): {BLANK}"], size=14, color=COLORS["muted"])
    slide.notes_slide.notes_text_frame.text = (
        "대상은 서버 SYSTEM_PROMPT 의 '제주를 찾는 여행자'에서 옮겼습니다. "
        "불편과 근거는 저장소에 기획안이 없어 ○○ 로 비웠습니다."
    )


def slide_3_features(prs):
    slide = new_slide(prs, COLORS["sand"])
    add_title(slide, "핵심 기능 3개")
    features = [
        ("테마로 책방 찾기", "탐색 · 지도에서 고르기"),
        ("AI에게 책방 코스 맡기기", "누구와 · 며칠 · 날씨까지"),
        ("내 여행에 저장", "웹 · 앱에서 같은 일정"),
    ]
    for i, (head, body) in enumerate(features):
        x = 0.7 + i * 4.05
        # 화면 캡처를 붙일 자리: 점선 상자를 지우고 그 자리에 그림을 넣으세요.
        shot = add_card(slide, x, 1.7, 3.75, 3.5, COLORS["white"], line=COLORS["muted"], dashed=True)
        label_in(shot, "화면 캡처", 16, COLORS["muted"], bold=False)
        add_badge(slide, x, 5.45, i + 1, COLORS["primary"])
        add_text(slide, x + 0.8, 5.42, 2.95, 0.5, [head], size=18, color=COLORS["ink"], bold=True)
        add_text(slide, x + 0.8, 5.95, 2.95, 0.5, [body], size=14, color=COLORS["muted"])
    slide.notes_slide.notes_text_frame.text = (
        "기능 이름은 brand.ts 의 HOME(테마 찾기 · AI 카드)과 메뉴 '내 여행'에서 옮겼습니다. "
        "점선 상자 자리에 화면 캡처를 붙이세요."
    )


def slide_4_structure(prs):
    slide = new_slide(prs, COLORS["sand"])
    add_title(slide, "구조와 내가 바꾼 세 가지")
    # 왼쪽: 화면 → 서버 → DB · AI
    screen = add_card(slide, 0.7, 2.6, 2.1, 1.5, COLORS["secondary"])
    label_in(screen, "화면\n웹 · 앱", 16, COLORS["white"])
    server = add_card(slide, 3.4, 2.6, 2.1, 1.5, COLORS["primary"])
    label_in(server, "서버\nFastAPI", 16, COLORS["white"])
    db = add_card(slide, 6.1, 1.8, 2.1, 1.2, COLORS["ink"])
    label_in(db, "DB\nSupabase", 14, COLORS["white"])
    ai = add_card(slide, 6.1, 3.7, 2.1, 1.2, COLORS["ink"])
    label_in(ai, "AI\nGemini", 14, COLORS["white"])
    add_arrow(slide, 2.8, 3.35, 3.4, 3.35)
    add_arrow(slide, 5.5, 3.1, 6.1, 2.4)
    add_arrow(slide, 5.5, 3.6, 6.1, 4.3)
    add_text(slide, 0.7, 5.3, 7.5, 0.5, ["화면은 서버 주소로만 데이터를 받습니다"], size=14, color=COLORS["muted"])
    # 오른쪽: 내가 바꾼 세 가지 (저장소 커밋에서)
    changes = [
        ("테마", "책방 테마 7개로 (THEMES)"),
        ("브랜드", "이름 · 문구 · 색을 책길로"),
        ("AI 역할", "책방 여행 안내자로"),
    ]
    for i, (head, body) in enumerate(changes):
        y = 1.8 + i * 1.25
        add_card(slide, 8.8, y, 3.85, 1.05, COLORS["white"], line=COLORS["line"])
        add_badge(slide, 9.0, y + 0.22, i + 1, COLORS["primary"])
        add_text(slide, 9.8, y + 0.12, 2.75, 0.85, [(head, True, COLORS["ink"]), (body, False, COLORS["muted"])], size=14)
    slide.notes_slide.notes_text_frame.text = (
        "구조는 README.md 의 그림을 줄였습니다. 바꾼 세 가지: "
        "api/constants.py THEMES, web/src/lib/brand.ts · globals.css, api/services/plan_ai.py SYSTEM_PROMPT."
    )


def slide_5_links(prs):
    slide = new_slide(prs, COLORS["primary_dark"])
    add_title(slide, "직접 써 보세요", color=COLORS["white"])
    add_text(slide, 0.7, 1.9, 7.6, 2.4, [
        ("GitHub  github.com/kamja521-byte/chaekolle", False, COLORS["white"]),
        (f"Vercel  {WEB_URL}", False, COLORS["white"]),
    ], size=20)
    add_text(slide, 0.7, 3.6, 7.6, 2.4, [
        ("배운 점", True, COLORS["line"]),
        (BLANK, False, COLORS["white"]),
    ], size=20)
    if QR_IMAGE.exists():
        # 그림 자체에 흰 여백이 있어 어두운 바탕에서도 카메라가 테두리를 찾습니다.
        slide.shapes.add_picture(str(QR_IMAGE), Inches(9.2), Inches(1.9), Inches(3.4), Inches(3.4))
    else:
        qr = add_card(slide, 9.2, 1.9, 3.4, 3.4, COLORS["white"])
        label_in(qr, "QR 코드\n(python docs/make_qr.py)", 16, COLORS["muted"], bold=False)
    add_text(slide, 9.2, 5.45, 3.4, 0.5, ["휴대폰 카메라로 찍어 보세요"], size=14, color=COLORS["line"], align=PP_ALIGN.CENTER)
    slide.notes_slide.notes_text_frame.text = (
        "배운 점은 저장소에 없어 ○○ 로 비웠습니다. QR 은 docs/qr.png(웹 주소)이고, docs/make_qr.py 로 다시 만듭니다."
    )


def main():
    prs = Presentation()
    prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)  # 16:9
    slide_1_title(prs)
    slide_2_problem(prs)
    slide_3_features(prs)
    slide_4_structure(prs)
    slide_5_links(prs)
    prs.save(OUT)
    print(f"만들었습니다: {OUT}")


if __name__ == "__main__":
    main()
