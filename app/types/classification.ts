// 1. 대분류 카테고리 (산업별, 생활별, 콘텐츠, 기능별, 전문가별)
export type MainCategory = 'INDUSTRY' | 'LIFE' | 'CONTENT' | 'FUNCTION' | 'EXPERT_ROLE';

// ==========================================
// [Matrix 1 & 2] 에이전트 인프라 및 AI 분류 체계
// ==========================================

// 세부 태그/분류 항목들 (엑셀 시트 내용 완벽 반영)
export type IndustryType = '반도체' | '조선' | '방산' | '자율주행' | '피지컬' | '드라마' | '우주' | '기술' | '로봇' | '웹툰' | 'K문화' | '유튜브' | 'K드라마' | '이슈별' | '노래';
export type ContentType = '창의적' | '시_문학_음악_창의적콘텐츠' | '음악' | '영화' | '시나리오' | '그림' | '소설' | '웹툰' | '프롬프트_번역_윤리' | '영역별' | '기능별' | '전문가별';
export type LifeType = '교육' | '자녀' | '부모' | '생활' | '음식' | '건강' | '운동' | '직업' | '정치' | '경제' | '사회' | '예술' | '문화' | '비즈니스' | '주식';
export type FunctionType = '영상_ST' | '음성_TTS' | '동시통역_SS' | '콘텐츠_TT' | '이미지_TT' | '프롬프트' | '개발' | '문화_국적_연령';

// 연동 인공지능 엔진 라인업
export type AIEngineModel = 'GPT' | 'Gemini' | 'NanoBanana' | 'MS' | 'Custom_TTS' | 'Custom_STT';

export interface AgentModule {
    id: string;
    mainCategory: MainCategory;
    subCategory: IndustryType | ContentType | LifeType | FunctionType;
    name: string;              // 에이전트 모듈명 (예: "영어/일어/이중국어 고전 에이전트")
    supportedModels: AIEngineModel[];
    promptVersion: string;     // 매뉴얼 내 '프롬프트' 제어용 버전
    isActive: boolean;
}

// ==========================================
// [Matrix 3 & 4] 인사 자원 및 전문가 자격 검증 체계
// ==========================================

// 조직 내부 직급 및 고용 형태
export type JobPosition = '사원' | '과장' | '팀장' | '임원' | '대표' | '수습' | '위원' | '이사' | '고문';
export type EmploymentType = '계약형' | '프리랜서' | '알바' | '정규직' | '외부협력';
export type DepartmentType = '개발_디자인_AI' | '기획' | '영업_마케팅' | '관리_상담_회계_총무' | 'TF비서팀' | '강사팀';

// 전문가 등급 및 자격 규정 기준
export type ExpertGrade = '규정' | '준규정' | '선택규정' | 'A등급' | 'D_4등급';

export interface ExpertQualification {
    hasLicense: boolean;         // 전문 자격증 보유 여부 (테솔, 교사자격증, AI자격증 등)
    careerYears: number;         // 경력 연수 (예: 각 영역 경력 20년 이상 등)
    specializedFields: string[]; // 특이 번역 분야, 이슈/인맥/공공, 해외 전문가 로비리스트 등
    availableTools: string[];    // 사용 가능 툴 (AI 에이전트 및 프롬프트 툴 포함)
    verifiedDocuments: ('이력서' | '자격증증명' | '통장내역' | '학위증명')[];
}

export interface ExpertResource {
    id: string;
    name: string;
    nationality: string;
    contact: string; // 이메일/주소/연락처 통합
    department: DepartmentType;
    position: JobPosition;
    employmentType: EmploymentType;
    grade: ExpertGrade;
    qualification: ExpertQualification;
    isApproved: boolean;
}

// ==========================================
// [Dashboard Core] 통합 관제 및 사이트 빌더 데이터 세트
// ==========================================

export interface SiteBuilderConfig {
    siteName: string;
    domain: string;
    language: 'ko' | 'en' | 'ja' | 'zh' | 'multi';
    assignedModules: string[]; // 할당된 AgentModule ID 목록
    infrastructure: {
        dbCapacity: '무제한' | string;
        trafficLimit: '제한없음' | string;
        sslStatus: '보안 인증완료' | '미인증';
    };
}