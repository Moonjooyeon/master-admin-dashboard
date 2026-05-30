// app/page.tsx
import Link from 'next/link';

export default function ProjectGateway() {
  return (
      <div className="min-h-screen bg-[#f4f4f5] flex items-center justify-center font-sans p-4">
        {/* 팝업 컨테이너 (RADIUS: 0 적용) */}
        <div className="w-full max-w-2xl bg-white border border-slate-800 shadow-[8px_8px_0_0_rgba(15,23,42,0.08)] rounded-none">

          {/* 헤더 */}
          <div className="bg-[#1e232e] text-white p-4 font-bold text-sm tracking-widest flex items-center gap-2">
            <span>◆</span> PROJECT GATEWAY
          </div>

          {/* 본문 영역 */}
          <div className="p-8">
            <p className="text-slate-700 text-sm font-medium mb-8">
              면접 과제 통합문
            </p>

            {/* 링크 버튼 목록 */}
            <div className="space-y-4 mb-10">
              <Link
                  href="/dashboard"
                  className="block w-full border border-slate-300 p-4 text-sm font-bold text-slate-800 hover:border-slate-800 hover:bg-slate-50 flex justify-between items-center group transition-none"
              >
                <span>[01] MULTI-SITE DASHBOARD v1.6 &rarr;</span>
                <span className="opacity-0 group-hover:opacity-100 text-blue-600">ENTER</span>
              </Link>

              {/* 미구현 페이지들은 클릭을 막아둡니다 */}
              <button className="w-full border border-slate-200 p-4 text-sm font-bold text-slate-400 text-left cursor-not-allowed flex justify-between items-center bg-slate-50">
                <span>[02] CONTENT PIPELINE v1.2 &rarr;</span>
              </button>

              {/* 🚀 3번 과제 링크 */}
              <Link
                  href="/agent"
                  className="block w-full border border-slate-300 p-4 text-sm font-bold text-slate-800 hover:border-slate-800 hover:bg-slate-50 flex justify-between items-center group transition-none"
              >
                <span>[03] AGENT CONTROL TOWER v0.1 &rarr;</span>
                <span className="opacity-0 group-hover:opacity-100 text-blue-600">ENTER</span>
              </Link>

              {/* 🚀 4번 과제 (B2C 테솔 페이지) 링크 추가 완료 */}
              <Link
                  href="/tesol"
                  className="block w-full border border-slate-300 p-4 text-sm font-bold text-slate-800 hover:border-slate-800 hover:bg-slate-50 flex justify-between items-center group transition-none"
              >
                <span>[04] TIME TESOL B2C RENEWAL &rarr;</span>
                <span className="opacity-0 group-hover:opacity-100 text-blue-600">ENTER</span>
              </Link>
            </div>

            {/* 하단 Git/서버 시스템 정보 (점선 처리) */}
            <div className="border-t border-dashed border-slate-300 pt-6 text-[11px] font-mono text-slate-500 space-y-4">
              <div className="flex justify-between">
                <div>
                  <div className="mb-1">GIT BRANCH:</div>
                  <div className="text-blue-600 font-bold">main</div>
                </div>
                <div className="text-right">
                  <div className="mb-1">DEPLOY SYSTEM:</div>
                  <div className="text-green-600 font-bold">VERCEL (READY)</div>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-4">
                <div className="mb-1">LAST REPO COMMIT:</div>
                <div>d8230d9 [feat(agentpage): HTML 파일 실시간 미리보기 기능 구현]</div>
              </div>
            </div>
          </div>

          {/* 푸터 (규칙 명시) */}
          <div className="border-t border-slate-800 bg-slate-50 p-2 text-center text-[10px] font-mono text-slate-600 font-bold">
            STATUS: LIVE | COMPLIANT WITH DESIGN RULES (RADIUS: 0, TRANSITION: NONE)
          </div>
        </div>
      </div>
  );
}