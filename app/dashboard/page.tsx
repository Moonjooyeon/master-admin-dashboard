// app/dashboard/page.tsx
import MasterDashboard from '../components/MasterDashboard';

export default function DashboardPage() {
    // 기존에 메인에서 렌더링하던 대시보드 컴포넌트를 이쪽 주소로 옮겨줍니다.
    return <MasterDashboard />;
}