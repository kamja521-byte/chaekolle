"""웹 배포 주소로 가는 QR 코드 그림을 만듭니다. → docs/qr.png

실행(저장소 맨 위 폴더에서):  python docs/make_qr.py
필요한 것: pip install "qrcode[pil]"
"""

from pathlib import Path

import qrcode

WEB_URL = "https://chaekolle.vercel.app"
OUT = Path(__file__).parent / "qr.png"


def main():
    # 오류 고침 단계 M: 화면에 조금 비치거나 인쇄가 흐려도 읽힙니다.
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=12, border=4)
    qr.add_data(WEB_URL)
    qr.make(fit=True)
    # 휴대폰 카메라가 가장 잘 읽는 검정 · 흰색 그대로 둡니다. (브랜드 색은 대비가 낮아질 수 있음)
    qr.make_image(fill_color="black", back_color="white").save(OUT)
    print(f"만들었습니다: {OUT} → {WEB_URL}")


if __name__ == "__main__":
    main()
