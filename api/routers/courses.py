"""책올레 하루 코스 주소. 누구나 볼 수 있습니다. 일은 services/courses.py 가 합니다."""

from typing import Literal

from fastapi import APIRouter

from schemas import BookstoreCourse
from services import courses

router = APIRouter(prefix="/courses", tags=["코스"])


@router.get("", response_model=list[BookstoreCourse])
def list_courses(lang: Literal["ko", "en", "ja", "zh"] = "ko"):
    # 정해 둔 네 언어 밖의 값은 FastAPI 가 422 로 막습니다(services/courses.py 의 LANGS 와 같게).
    return courses.list_courses(lang=lang)
