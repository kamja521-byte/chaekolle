"""책올레 하루 코스 주소. 누구나 볼 수 있습니다. 일은 services/courses.py 가 합니다."""

from fastapi import APIRouter

from schemas import BookstoreCourse
from services import courses

router = APIRouter(prefix="/courses", tags=["코스"])


@router.get("", response_model=list[BookstoreCourse])
def list_courses():
    return courses.list_courses()
