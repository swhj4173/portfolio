export interface Project {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  category: string;
  categoryLabel: string;
  budget: string;
  budgetValue: number; // in KRW
  period: string;
  status: '진행중' | '사업완료';
  role: string;
  contributionPlanning: number;
  contributionOperation: number;
  organization: string;
  url?: string;
  isUrlPublic: boolean;
  summary: string;
  points: string[];
  metrics?: { label: string; value: string }[];
  accentColor: string;
}

export interface CareerItem {
  period: string;
  duration: string;
  company: string;
  departmentRole: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  school: string;
  major: string;
  note?: string;
}

export interface CertificationItem {
  date: string;
  title: string;
  issuer?: string;
}

export const PERSONAL_INFO = {
  name: "강다영",
  nameEn: "Dayoung Kang",
  roleTitle: "Service Planner & PM",
  catchphrase: "‘데이터’로 증명하는 기획자 강다영입니다.",
  heroHeadline1: "DATA-DRIVEN SERVICE &",
  heroHeadline2: "PM STRATEGY",
  heroHeadline3: "PARTNER",
  email: "ekdud3274@naver.com",
  phone: "010-3274-0610",
  location: "서울 마포구 창전동",
  birth: "1995.10.01",
  totalExperience: "4년 7개월+",
  quote: "‘책’처럼 사람의 마음을 끌어당기는 콘텐츠와 서비스를 기획하여 귀사의 비전을 현실로 만듭니다.",
  subQuote: "“책은 마음의 창문이다.” — 헨리 워즈워스 롱펠로",
  workTypes: ["UI/UX PLANNING", "DATA ANALYSIS", "EDUTECH AX", "B2B SAAS"],
  stats: [
    { label: "누적 수주 및 수행 예산", value: "26.8억+", note: "총 6개 핵심 사업 리딩" },
    { label: "총 실무 경력", value: "4년 7개월+", note: "공공 AX · R&D · SaaS" },
    { label: "온보딩 전환율 개선", value: "+150%", note: "30% → 75% 달성" },
    { label: "평균 사용자 만족도", value: "4.5 / 5.0", note: "비개발자 친화적 UX" },
  ]
};

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    number: 1,
    title: "2026 양주시 AI 디지털교실 제안 및 서비스 기획",
    subtitle: "사용자 중심 교육 서비스 통합 학습 경험 및 AI 디지털교실 플랫폼 설계",
    category: "public-ax",
    categoryLabel: "공공 AX / 교육 플랫폼",
    budget: "금 430,000,000원 (4.3억)",
    budgetValue: 430000000,
    period: "2026.01.01 ~ 2026.12.31",
    status: "진행중",
    role: "제안 및 UI/UX 기획 90%, 운영 10%",
    contributionPlanning: 90,
    contributionOperation: 10,
    organization: "2026년 양주시 꿈자람센터 AI 디지털교실 교육프로그램",
    url: "https://www.yangju.go.kr/yjcareer/usr/main.do",
    isUrlPublic: true,
    accentColor: "#2563EB",
    summary: "도농 복합 지역 내 교육 격차를 해소하고, 배움의 '기회'를 넘어 '방식'을 혁신하는 지자체 맞춤형 AI 디지털 교육 LMS 및 서비스 기획.",
    points: [
      "양주시 디지털교육 홈페이지 및 LMS 기획 총괄",
      "학습자와 지자체 운영자 모두를 만족시키는 통합 학습 경험(UX) 여정 설계",
      "AI를 통한 맞춤형 커리큘럼 추천 및 학습 진도 관리 인터페이스 설계",
      "지역 격차를 해소하는 지속 가능한 균형형 공공 교육 모델 수립"
    ],
    metrics: [
      { label: "사업 예산", value: "4.3억원" },
      { label: "기획 기여도", value: "90%" },
      { label: "대상 지역", value: "양주시 전역" }
    ]
  },
  {
    id: "project-2",
    number: 2,
    title: "경산시 지역아동센터 스마트학습지원 사업 제안 및 기획",
    subtitle: "분산된 지역아동센터 환경을 통합하는 오픈마켓형 교육 플랫폼",
    category: "public-ax",
    categoryLabel: "공공 AX / 맞춤형 LMS",
    budget: "금 570,000,000원 (5.7억)",
    budgetValue: 570000000,
    period: "2025.09.01 ~ 2026.12.31",
    status: "진행중",
    role: "제안 및 UI/UX 기획 100%, 운영 50%",
    contributionPlanning: 100,
    contributionOperation: 50,
    organization: "경산시 지역아동센터 스마트학습지원 사업단",
    isUrlPublic: false,
    accentColor: "#0D9488",
    summary: "지역아동센터별로 파편화되어 있던 운영 환경을 통합하고, 학습자 선택권 기반 오픈마켓형 UX와 독서·멘토링을 결합한 통합 에듀테크 생태계 구축.",
    points: [
      "경산시 스마트학습 전용 홈페이지 및 맞춤형 LMS 전체 기획",
      "AI 기반 학생 수준 진단 및 취약 계층 교육 격차 해소 솔루션",
      "학습자 스스로 과정을 선택하는 '오픈마켓형' 직관적 인터랙션 구조 설계",
      "학습 · 독서 · 멘토링 3대 핵심 요소를 융합한 자기주도적 진로 탐색 경험 디자인"
    ],
    metrics: [
      { label: "사업 예산", value: "5.7억원" },
      { label: "기획 기여도", value: "100%" },
      { label: "플랫폼 유형", value: "오픈마켓형 LMS" }
    ]
  },
  {
    id: "project-3",
    number: 3,
    title: "2025 광진미래기술체험관 제안 및 서비스 기획",
    subtitle: "구민 인증부터 실시간 수강신청·이력관리까지 End-to-End 플랫폼 구축",
    category: "public-ax",
    categoryLabel: "공공 플랫폼 / 체험관",
    budget: "금 700,000,000원 (7.0억)",
    budgetValue: 700000000,
    period: "2025.11.01 ~ 2026.02.28",
    status: "사업완료",
    role: "제안 및 UI/UX 기획 90%, 운영 10%",
    contributionPlanning: 90,
    contributionOperation: 10,
    organization: "2025 광진미래기술체험관 프로그램 운영 및 관리",
    url: "https://futuregwangjin.kr/",
    isUrlPublic: true,
    accentColor: "#7C3AED",
    summary: "사전 인프라가 전혀 없던 제로 상태에서 광진구민 인증, 실시간 강좌 신청, 이력관리 및 결과물 연동을 아우르는 올인원 구민 플랫폼 신규 구축.",
    points: [
      "통합 교육 플랫폼 구축으로 기존 오프라인 수기 운영의 구조적 혁신 달성",
      "광진구민 인증 API, 대기열 수강신청, 이력관리 기능을 담은 직관적 UI/UX",
      "학습자 여정을 세밀하게 추적한 End-to-End 플로우 설계로 높은 구민 만족도 달성",
      "지역 데이터를 활용한 AI 프로젝트 연계 (교육 → 창작물 → 지역 환원)"
    ],
    metrics: [
      { label: "사업 예산", value: "7.0억원" },
      { label: "기획 기여도", value: "90%" },
      { label: "신규 구축", value: "0에서 100% 런칭" }
    ]
  },
  {
    id: "project-4",
    number: 4,
    title: "NIPA 2023년 유망 SaaS 플랫폼 기획 (Stockflow)",
    subtitle: "전문 인력 의존 물류 체계를 누구나 쓰는 온디맨드 WMS SaaS로 전환",
    category: "saas-rnd",
    categoryLabel: "B2B SaaS / 물류 WMS",
    budget: "금 464,000,000원 (4.64억)",
    budgetValue: 464000000,
    period: "2023.06.01 ~ 2024.07.31",
    status: "사업완료",
    role: "제안 및 UI/UX 기획 100%, 운영 20% (PM 리딩)",
    contributionPlanning: 100,
    contributionOperation: 20,
    organization: "정보통신산업진흥원(NIPA) 유망 SaaS 개발·육성 지원 사업",
    url: "https://www.stockflow.it/",
    isUrlPublic: true,
    accentColor: "#EA580C",
    summary: "복잡하고 숙련도가 요구되던 기존 WMS를 일반 창고 관리자도 즉각 활용할 수 있는 반응형 웹 SaaS로 탈바꿈하고, 구독 모델로 신규 매출 파이프라인 개척.",
    points: [
      "WMS SaaS 플랫폼 전반 서비스 기획 및 PM 단독 리딩 (기여도 100%)",
      "구독형 SaaS 비즈니스 모델 구축을 통해 런칭 초기 7% 매출 발생 성과",
      "전문 지식 없이도 바로 입·출고를 통제할 수 있는 모듈형 On-demand UX 설계",
      "제조부터 유통·이커머스까지 다양한 산업군에 동시 적용 가능한 확장성 확보"
    ],
    metrics: [
      { label: "사업 예산", value: "4.64억원" },
      { label: "매출 성과", value: "신규 매출 7% 창출" },
      { label: "PM 리딩", value: "기여도 100%" }
    ]
  },
  {
    id: "project-5",
    number: 5,
    title: "중기부 기술혁신개발사업 RPA SaaS 플랫폼 기획",
    subtitle: "비개발자도 5분 만에 자동화 봇을 구축하는 셀프 온보딩 RPA 플랫폼",
    category: "saas-rnd",
    categoryLabel: "B2B SaaS / 업무 자동화",
    budget: "금 500,000,000원 (5.0억)",
    budgetValue: 500000000,
    period: "2022.08.01 ~ 2024.07.31",
    status: "사업완료",
    role: "제안 및 UI/UX 기획 80%, 운영 10%",
    contributionPlanning: 80,
    contributionOperation: 10,
    organization: "중소기업기술혁신개발 유망기술 개발(수출지향형) 사업",
    url: "https://www.bizautomate.co.kr/",
    isUrlPublic: true,
    accentColor: "#2563EB",
    summary: "진입 장벽이 높았던 엔터프라이즈 RPA를 웹 기반 셀프서비스 SaaS로 재해석하여 온보딩 완료율을 30%에서 75%로 대폭 수직 상승시킨 대표 프로젝트.",
    points: [
      "비개발자/현업 담당자 중심의 마우스 기반 업무 자동화 워크플로우 설계",
      "복잡한 개발 파라미터를 직관적 위젯으로 시각화한 인터랙션 구조 기획",
      "초기 사용자 테스트(UT) 기반 온보딩 완료율 개선: 30% → 75% 달성 (+150%)",
      "실제 도입 사용자 대상 만족도 4.5 / 5.0점 획득 및 산업별 표준 템플릿 배포"
    ],
    metrics: [
      { label: "온보딩 전환율", value: "30% → 75%" },
      { label: "사용자 만족도", value: "4.5 / 5.0" },
      { label: "사업 예산", value: "5.0억원" }
    ]
  },
  {
    id: "project-6",
    number: 6,
    title: "중소기업 혁신 바우처 쇼핑몰 통합관리 플랫폼 기획",
    subtitle: "소상공인을 위한 다채널 상품·주문·배송 원클릭 B2B 솔루션",
    category: "commerce",
    categoryLabel: "B2B 커머스 / 플랫폼",
    budget: "금 50,000,000원 (5천만원)",
    budgetValue: 50000000,
    period: "2022.07.01 ~ 2022.12.31",
    status: "사업완료",
    role: "제안 및 UI/UX 기획 75%, 운영 20%",
    contributionPlanning: 75,
    contributionOperation: 20,
    organization: "2022년도 중소기업 혁신 바우처사업",
    isUrlPublic: false,
    accentColor: "#059669",
    summary: "스마트스토어, 쿠팡 등 다채널 입점 소상공인이 상품 등록부터 발송까지 단일 관리자 화면에서 끝낼 수 있도록 UX 동선을 극대화한 플랫폼.",
    points: [
      "B2B 쇼핑몰 통합관리 백오피스 서비스 구조 및 데이터 흐름 설계",
      "상품 등록 한번으로 제휴 마켓 전체에 동기화되는 자동화 프로세스 기획",
      "IT 비숙련 1인 창업자도 매뉴얼 없이 쓰는 User-friendly 컴포넌트 디자인",
      "상점 기술 보급 사업 모델 구축을 통해 2억 원의 신규 연계 매출 달성"
    ],
    metrics: [
      { label: "신규 매출", value: "2억원 달성" },
      { label: "기획 기여도", value: "75%" },
      { label: "타깃 사용자", value: "소상공인 1인 상점" }
    ]
  }
];

export const OTHER_STUDIES = [
  {
    id: "study-1",
    title: "회사 공식 홈페이지 고도화 & 리브랜딩",
    tag: "UI/UX & Branding",
    subtitle: "스마트 물류 솔루션 DI/DX 전문 기업 브랜딩 및 CTR 20% 개선",
    contribution: "UI/UX 기획 및 화면 설계 100%",
    asIs: "콘텐츠 구조가 산발적이고 사업 영역의 전문 기술 브랜딩이 부재하여 잠재 고객 이탈 발생",
    toBe: "메타데이터 체계화, 솔루션 쇼케이스 전면 개편, 클릭률(CTR) 20% 향상 및 테이크솔루션 브랜드 가치 제고",
    impact: "+20% CTR 상승",
    points: [
      "정보 구조도(IA) 재정립 및 반응형 인터랙션 디자인",
      "솔루션 도입 문의 전환(CTA) 동선 최적화",
      "SEO 메타데이터 및 B2B 신뢰도 강화 비주얼 스토리라인 기획"
    ]
  },
  {
    id: "study-2",
    title: "세종시 주택시장 특성 분석 및 가격 예측",
    tag: "Data Analysis & ML",
    subtitle: "2021 세종시 주택시장 빅데이터 공모전 (인사이트 도출 & 정책 모델링)",
    contribution: "데이터 전처리 및 시각화 30%, 분석 보고서 작성 70%",
    period: "2021.03.01 ~ 2021.05.01",
    asIs: "단순 통계 중심 접근 시 신도시 고유의 다변화 변수 및 급격한 정책 변동 설명의 한계",
    toBe: "뉴스 크롤링 워드클라우드 + 인구 및 상권 외부 데이터 결합을 통한 가격지수 신규 지표 개발",
    impact: "예비 창업자 및 정책 입안자 대상 데이터 기반 인사이트 도출",
    points: [
      "뉴스 크롤링 분석으로 부동산 유형별 대중 관심도(아파트 > 주택 > 토지) 정량 검증",
      "높은 유소년 인구 비중을 바탕으로 미래 성장 잠재력 및 행정수도 특성 도출",
      "실거래가 한계 요인과 정책 변수를 분석하여 차세대 데이터 파이프라인 방향성 제시"
    ]
  }
];

export const CAREER_HISTORY: CareerItem[] = [
  {
    company: "(주)이앤오즈",
    departmentRole: "미래교육실 / 주임",
    period: "2025.04 – 2026.03",
    duration: "1년",
    highlights: [
      "교육 AX(AI Transformation) 신규 사업 기획 및 수주 제안 총괄",
      "양주시 AI 디지털교실, 광진미래기술체험관 등 공공 에듀테크 플랫폼 서비스 기획 (Web/LMS)",
      "사용자 중심(학습자/행정관) 대시보드 및 지자체 교육 플랫폼 아키텍처 수립"
    ]
  },
  {
    company: "루벤티스(주)",
    departmentRole: "사업기획팀 / 전임연구원",
    period: "2021.05 – 2024.07",
    duration: "3년 3개월",
    highlights: [
      "중기부 및 NIPA 주관 대형 R&D 국책 과제 제안서 작성 및 사업 관리",
      "WMS(창고관리) 및 RPA(업무자동화) B2B SaaS 프로덕트 기획 및 PM 리딩",
      "초기 사용자 UT를 통한 온보딩 성공률 30% → 75% 극대화 및 구독 모델 수립"
    ]
  },
  {
    company: "한국가스공사",
    departmentRole: "신기술사업부 / 인턴",
    period: "2018.09 – 2018.12",
    duration: "4개월",
    highlights: [
      "에너지 분야 특허기술이전 홍보 책자 기획 및 콘텐츠 제작",
      "기술 데이터 및 지식재산권 정보 시각화 자료 편찬"
    ]
  }
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: "2014.03 – 2019.02",
    school: "대구대학교",
    major: "영문학과 졸업 (학점 4.06 / 4.5)",
    note: "복수전공: 관광경영학"
  },
  {
    period: "2011.03 – 2014.02",
    school: "제주 남녕고등학교",
    major: "인문계열 졸업"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    date: "2020.12",
    title: "핀테크 디지털 사이언티스트 양성교육",
    issuer: "금융·데이터 분석 전문 과정"
  },
  {
    date: "2018.08",
    title: "사회조사분석사 2급",
    issuer: "한국산업인력공단"
  },
  {
    date: "2018.08",
    title: "전산회계 1급",
    issuer: "한국세무사회"
  }
];

export const CAPABILITIES = [
  {
    title: "서비스 & UI/UX 기획",
    skills: ["Figma", "User Journey Map", "IA (정보구조도)", "Wireframing", "UT & Onboarding Optimization"],
    description: "사용자가 설명서를 보지 않아도 바로 이해할 수 있는 직관적인 경험과 End-to-End 플로우를 설계합니다."
  },
  {
    title: "정부 R&D 및 공공 AX 제안",
    skills: ["과제 제안서 작성", "WBS 일정 관리", "사업 예산 편성", "LMS 아키텍처", "성과 지표(KPI) 관리"],
    description: "4.3억~7.0억 규모의 공공 및 지자체 국책 과제를 기획하고 높은 수주 평가를 이끌어냅니다."
  },
  {
    title: "데이터 기반 의사결정",
    skills: ["사회조사분석", "데이터 시각화", "웹 크롤링 분석", "지표 모델링", "SQL 기초"],
    description: "단순한 추측이 아닌 통계와 사용자 데이터 정량 검증을 통해 기능 우선순위와 솔루션을 도출합니다."
  },
  {
    title: "문서화 & 커뮤니케이션",
    skills: ["Notion", "한글 2022", "MS PowerPoint", "MS Excel", "Confluence"],
    description: "기획자-디자이너-개발자 간의 불필요한 마찰을 줄이는 정교한 기능 정의서와 명확한 화면 설계를 제공합니다."
  }
];

export const FAQS = [
  {
    q: "공공 AX 사업 제안과 민간 SaaS 기획을 모두 수행할 수 있나요?",
    a: "네, 공공 사업(양주시, 경산시, 광진구 등 4억~7억 규모)의 엄격한 제안 심사 기준과 행정/학습자 이중 구조를 성공적으로 설계한 경험이 있으며, 동시에 민간 WMS 및 RPA B2B SaaS의 빠른 온보딩과 구독 수익 모델(매출 창출 및 온보딩 75% 달성)을 이끌어낸 풍부한 실무 경험을 보유하고 있습니다."
  },
  {
    q: "데이터 분석 역량이 실제 서비스 기획에 어떻게 반영되나요?",
    a: "사회조사분석사 자격과 디지털 사이언티스트 교육을 바탕으로, 감에 의존하지 않고 사용자 이탈 지점 분석, UT 데이터 정량 측정(30%→75% 개선), 세종시 주택시장 예측과 같은 통계 기반 가치 제안을 기획서와 UX 시나리오에 즉각 녹여냅니다."
  },
  {
    q: "비개발자나 소상공인 대상 UX를 설계할 때 가장 중점을 두는 원칙은 무엇인가요?",
    a: "‘학습 비용의 제로화’입니다. RPA 플랫폼이나 B2B 쇼핑몰 통합관리 기획 시, 전문 용어를 배제하고 마우스 드래그 및 3단계 위자드 온보딩을 적용해 첫 접속 후 5분 이내에 핵심 작업을 완료할 수 있도록 설계했습니다."
  },
  {
    q: "개발팀 및 유관 부서와의 협업 방식은 어떻게 되나요?",
    a: "기획 단계부터 개발 구현 가능성을 염두에 두고 Figma 컴포넌트와 예외 케이스(Edge Cases), 정책 테이블을 상세히 명시합니다. 또한 스프린트 단위로 빠른 피드백 루프를 형성해 기획 의도가 온전히 제품으로 구현되도록 밀착 조율합니다."
  }
];
