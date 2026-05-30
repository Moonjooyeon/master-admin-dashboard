// app/mock/dbData.ts

export interface DbResourceInfo {
    id: string;
    dbType: string;         // DB 구분
    resourceType: string;   // 자원 유형
    valueOrStatus: string;  // 값/상태
    updateStatus: string;   // 업데이트
}

export const dbResourceList: DbResourceInfo[] = [
    {
        id: 'db-01',
        dbType: '사용자 DB',
        resourceType: '회원 정보 & 소셜 로그인 활동 로그',
        valueOrStatus: 'Premium',
        updateStatus: '실시간 동기화',
    },
    {
        id: 'db-02',
        dbType: '관리자 DB',
        resourceType: '테넌트 분양 권한 & 마스터 접근 통제',
        valueOrStatus: '보안인증',
        updateStatus: '보안 필터 작동',
    },
    {
        id: 'db-03',
        dbType: '전문가 DB',
        resourceType: '출제자·채점자 통합 인력 풀 & 평가 이력',
        valueOrStatus: '5,301명',
        updateStatus: '검증 테이블 동기화',
    },
    {
        id: 'db-04',
        dbType: '기업 DB',
        resourceType: 'B2B 파트너 계정 & 정산 거래 계약 매핑',
        valueOrStatus: '128개사',
        updateStatus: '정상 가동중',
    },
    {
        id: 'db-05',
        dbType: '공유 콘텐츠',
        resourceType: '문제은행 자산, 마스터 교재, 커리큘럼',
        valueOrStatus: '18.5만건',
        updateStatus: '콘텐츠 최신화',
    },
];