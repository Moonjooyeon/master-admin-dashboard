// app/mock/siteData.ts

// 3단: 인프라 통계 데이터 타입
export interface DashboardStat {
    id: string;
    label: string;
    value: string | number;
    highlight?: boolean; // 파란색 등 강조 여부
    colSpan?: boolean;   // 가로로 2칸을 차지할지 여부
}

export const dashboardStatsData: DashboardStat[] = [
    { id: 'stat-1', label: '가동 사이트 수', value: 5, highlight: true },
    { id: 'stat-2', label: '누계 트래픽 (월)', value: '180 TB' },
    { id: 'stat-3', label: '전체 매출 현황 (오늘)', value: '1.57억', colSpan: true },
];

// 4단: 활성 사이트 데이터 타입
export interface ActiveSite {
    id: string;
    name: string;
    status: 'active' | 'pending';
}

export const activeSitesData: ActiveSite[] = [
    { id: 'site-1', name: '1. 시험 센터', status: 'active' },
    { id: 'site-2', name: '2. 메타 번역', status: 'active' },
    { id: 'site-3', name: '3. 통독문서', status: 'active' },
    { id: 'site-4', name: '4. 전시회', status: 'active' },
    { id: 'site-pending', name: '+ 추가 대기', status: 'pending' },
];