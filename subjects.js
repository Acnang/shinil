// 2026학년도 2학기 2학년 과목 (교과평가계획 요약 기준)
// graded=false 인 과목은 석차등급이 없어 등급컷 집계에서 제외됩니다.
export const SUBJECTS = {
  2: [
    { id: "dokseo", name: "독서와 작문", credits: 4, graded: true },
    { id: "calc1", name: "미적분Ⅰ", credits: 4, graded: true },
    { id: "geom", name: "기하", credits: 3, graded: true },
    { id: "econmath", name: "경제 수학", credits: 3, graded: true },
    { id: "eng2", name: "영어Ⅱ", credits: 5, graded: true },
    { id: "eastasia", name: "동아시아 역사 기행", credits: 3, graded: true },
    { id: "politics", name: "정치", credits: 3, graded: true },
    { id: "humanethics", name: "인문학과 윤리", credits: 3, graded: true },
    { id: "intl", name: "국제 현안과 지역 탐구", credits: 3, graded: true },
    { id: "mech", name: "역학과 에너지", credits: 3, graded: true },
    { id: "matter", name: "물질과 에너지", credits: 3, graded: true },
    { id: "cell", name: "세포와 물질대사", credits: 3, graded: true },
    { id: "earth", name: "지구시스템과학", credits: 3, graded: true },
    { id: "sw", name: "소프트웨어와 생활", credits: 3, graded: true },
    { id: "jp", name: "일본어 회화", credits: 3, graded: true },
    { id: "sports1", name: "스포츠 생활1", credits: 2, graded: false },
    { id: "art", name: "미술창작", credits: 3, graded: false },
  ],
};

export const SUBJECT_MAP = Object.fromEntries(
  Object.values(SUBJECTS).flat().map((s) => [s.id, s])
);
