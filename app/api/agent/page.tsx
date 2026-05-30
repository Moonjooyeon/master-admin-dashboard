// app/agent/page.tsx
"use client";

import React, { useState, useRef, useEffect } from 'react';

// --- 타입 정의 ---
interface LogEntry {
    id: string;
    time: string;
    text: string;
    isUser: boolean;
}

interface TaskEntry {
    id: string;
    title: string;
    priority: 'HIGH' | 'NORMAL' | 'LOW';
    status: '진행중' | '대기' | '완료';
}

export default function AgentControlTower() {
    // --- 상태 관리 ---
    const [quickCommand, setQuickCommand] = useState('');
    const [logs, setLogs] = useState<LogEntry[]>([
        { id: '1', time: '14:32:01', text: '> agent started task: design.md', isUser: false },
        { id: '2', time: '14:32:03', text: '> reading skill files...', isUser: false },
        { id: '3', time: '14:32:05', text: '> writing section 3/13', isUser: false },
    ]);
    const [isPaused, setIsPaused] = useState(false);

    // 태스크 상태 관리 (기존 정적 데이터를 상태로 분리)
    const [tasks, setTasks] = useState<TaskEntry[]>([
        { id: 't1', title: 'design.md 작성', priority: 'HIGH', status: '진행중' },
        { id: 't2', title: '기획서 초안 완성', priority: 'NORMAL', status: '진행중' },
        { id: 't3', title: '프론트 폼 마크업', priority: 'NORMAL', status: '대기' },
        { id: 't4', title: '요구사항 정리', priority: 'NORMAL', status: '완료' },
    ]);

    // 새 태스크 추가 모달 상태
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskPriority, setNewTaskPriority] = useState<'HIGH' | 'NORMAL' | 'LOW'>('NORMAL');

    const logContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [logs]);

    const getCurrentTime = () => {
        const now = new Date();
        return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    };

    const handleSendCommand = () => {
        if (!quickCommand.trim()) return;
        const userLog: LogEntry = {
            id: Date.now().toString(),
            time: getCurrentTime(),
            text: `> User Command: ${quickCommand}`,
            isUser: true,
        };
        setLogs(prev => [...prev, userLog]);
        setQuickCommand('');

        setTimeout(() => {
            setLogs(prev => [...prev, {
                id: Date.now().toString() + '-sys',
                time: getCurrentTime(),
                text: '> [System] Accepted command. Processing...',
                isUser: false
            }]);
        }, 800);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendCommand();
        }
    };

    // --- 새 지시사항 추가 로직 ---
    const handleAddTask = () => {
        if (!newTaskTitle.trim()) {
            alert("지시사항 내용을 입력해주세요.");
            return;
        }

        // 새 태스크 생성 (기본 상태는 '대기')
        const newTask: TaskEntry = {
            id: `task-${Date.now()}`,
            title: newTaskTitle,
            priority: newTaskPriority,
            status: '대기'
        };

        setTasks(prev => [...prev, newTask]);
        setIsModalOpen(false); // 모달 닫기
        setNewTaskTitle(''); // 입력창 초기화
        setNewTaskPriority('NORMAL');

        // 시스템 로그에도 자동으로 기록
        setLogs(prev => [...prev, {
            id: Date.now().toString() + '-sys-task',
            time: getCurrentTime(),
            text: `> [System] New task added to queue: "${newTaskTitle}"`,
            isUser: false
        }]);
    };

    // 통계 계산
    const inProgressCount = tasks.filter(t => t.status === '진행중').length;
    const waitingCount = tasks.filter(t => t.status === '대기').length;
    const completedCount = tasks.filter(t => t.status === '완료').length;

    return (
        <div className="flex flex-col h-screen bg-[#f4f4f5] font-sans text-slate-800 overflow-hidden relative">

            {/* --- 상단 헤더 --- */}
            <header className="bg-[#1e232e] text-slate-300 px-4 py-2 flex justify-between items-center text-xs font-mono shrink-0">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-sm animate-pulse"></span>
                    <span className="font-bold text-white tracking-widest text-sm">AGENT CONTROL TOWER v0.1</span>
                </div>
                <div className="flex space-x-6">
                    <span className="text-emerald-400 font-bold">LIVE</span><span>|</span>
                    <span className="font-bold text-white">Claude (Sonnet 4.6)</span><span>|</span>
                    <span>Managing Active Tasks</span>
                </div>
                <div className="text-slate-400">2026.05.30 14:04:42</div>
            </header>

            <div className="flex flex-1 overflow-hidden">

                {/* --- 1단: 좌측 사이드바 --- */}
                <aside className="w-56 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0">
                    <nav className="py-4">
                        <ul className="text-sm font-bold text-slate-600">
                            <li className="px-6 py-3 flex justify-between items-center bg-blue-50 text-blue-600 border-l-4 border-blue-600 cursor-pointer">
                                <span>▶ TASKS</span>
                                <span className="border border-blue-200 bg-white px-1.5 py-0.5 text-xs rounded text-blue-600">{tasks.length}</span>
                            </li>
                            <li className="px-6 py-3 hover:bg-slate-50 cursor-pointer">FILES</li>
                            <li className="px-6 py-3 hover:bg-slate-50 cursor-pointer">SKILLS</li>
                            <li className="px-6 py-3 hover:bg-slate-50 cursor-pointer">HISTORY</li>
                            <li className="px-6 py-3 hover:bg-slate-50 cursor-pointer">PROFILE</li>
                        </ul>
                    </nav>
                    <div className="p-4 border-t border-slate-200 text-xs font-mono text-slate-500 bg-slate-50">
                        <div className="flex items-center gap-1.5 mb-1">
                            <span className="w-2 h-2 bg-emerald-500 rounded-sm"></span>CONNECTED
                        </div>
                        <div className="mb-1">ws://localhost:8080</div>
                        <div>UPTIME 02:14:36</div>
                    </div>
                </aside>

                {/* --- 2단: 중앙 작업 목록 --- */}
                <main className="flex-1 bg-slate-50/50 p-6 overflow-y-auto relative">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-[#242b38] text-white px-4 py-2 text-xs font-bold tracking-wider rounded-t-sm">
                            TODAY'S TASKS
                        </div>
                        <div className="bg-white border-x border-b border-slate-200 p-4 rounded-b-sm shadow-sm">
                            <div className="flex gap-4 text-xs font-semibold text-slate-700 border-b pb-4 mb-4">
                                <span>날짜: 2026.05.30</span><span>|</span>
                                <span className="text-blue-600">진행중: {inProgressCount}</span><span>|</span>
                                <span className="text-slate-500">완료: {completedCount}</span><span>|</span>
                                <span className="text-amber-600">대기: {waitingCount}</span>
                            </div>

                            {/* 배열을 순회하며 태스크 렌더링 */}
                            <div className="space-y-3">
                                {tasks.map(task => (
                                    <div key={task.id} className={`flex items-center justify-between p-3 border border-slate-200 rounded transition-colors bg-white ${task.status === '완료' ? 'opacity-50' : 'hover:border-blue-300'}`}>
                                        <div className="flex items-center gap-4">
                                            {/* 상태별 아이콘 */}
                                            {task.status === '진행중' && <span className="text-[10px] text-emerald-500 animate-pulse">●</span>}
                                            {task.status === '대기' && <span className="text-[10px] text-slate-400">○</span>}
                                            {task.status === '완료' && <span className="text-xs text-slate-400">✓</span>}

                                            {/* 우선순위 뱃지 */}
                                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                                                task.priority === 'HIGH' ? 'text-amber-600 bg-amber-50 border-amber-200' :
                                                    task.priority === 'NORMAL' ? 'text-blue-600 bg-blue-50 border-blue-200' :
                                                        'text-slate-600 bg-slate-50 border-slate-200'
                                            }`}>
                        {task.priority}
                      </span>

                                            {/* 제목 */}
                                            <span className={`text-sm font-bold text-slate-800 ${task.status === '완료' ? 'line-through text-slate-500' : ''}`}>
                        {task.title}
                      </span>
                                        </div>
                                        <button className="text-slate-400 border px-2 py-1 rounded hover:bg-slate-50">↗</button>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-4 rounded shadow-sm transition-colors"
                            >
                                + 새 지시사항 추가
                            </button>
                        </div>
                    </div>

                    {/* 새 지시사항 추가 모달창 (Overlay) */}
                    {isModalOpen && (
                        <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm flex justify-center items-center z-50">
                            <div className="bg-white p-6 rounded-md shadow-lg border border-slate-200 w-96">
                                <h3 className="font-bold text-slate-800 mb-4 border-b pb-2">새 지시사항 추가</h3>

                                <div className="space-y-4 text-sm mb-6">
                                    <div>
                                        <label className="block text-slate-600 font-semibold mb-1">지시 내용</label>
                                        <input
                                            type="text"
                                            value={newTaskTitle}
                                            onChange={(e) => setNewTaskTitle(e.target.value)}
                                            className="w-full border p-2 rounded focus:outline-none focus:border-blue-500"
                                            placeholder="예: 백엔드 API 명세서 작성"
                                            autoFocus
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-slate-600 font-semibold mb-1">우선 순위</label>
                                        <select
                                            value={newTaskPriority}
                                            onChange={(e) => setNewTaskPriority(e.target.value as any)}
                                            className="w-full border p-2 rounded focus:outline-none focus:border-blue-500"
                                        >
                                            <option value="HIGH">HIGH (높음)</option>
                                            <option value="NORMAL">NORMAL (보통)</option>
                                            <option value="LOW">LOW (낮음)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded text-slate-600 hover:bg-slate-50 text-sm font-bold">취소</button>
                                    <button onClick={handleAddTask} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-bold">추가하기</button>
                                </div>
                            </div>
                        </div>
                    )}
                </main>

                {/* --- 3단: 우측 실시간 로그 & 명령어 패널 --- */}
                <aside className="w-80 bg-slate-50 border-l border-slate-200 flex flex-col shrink-0">
                    <div className="bg-[#242b38] text-white px-3 py-1.5 text-xs font-bold tracking-wider flex justify-between items-center">
                        <span>LIVE LOG</span>
                        {isPaused && <span className="text-red-400 text-[10px]">PAUSED</span>}
                    </div>

                    <div ref={logContainerRef} className="flex-1 p-3 overflow-y-auto font-mono text-[11px] space-y-1 bg-[#1e232e] text-slate-300">
                        {logs.map((log) => (
                            <div key={log.id} className={log.isUser ? "text-blue-300 font-semibold" : "text-slate-400"}>
                                [{log.time}] {log.text}
                            </div>
                        ))}
                        <div className="text-blue-500 font-bold animate-pulse mt-2">█</div>
                    </div>

                    <div className="p-2 border-t border-slate-200 flex justify-between gap-2 bg-white">
                        <div className="flex gap-2">
                            <button onClick={() => setIsPaused(!isPaused)} className={`text-xs font-bold border px-3 py-1 rounded transition-colors ${isPaused ? 'bg-red-50 text-red-600 border-red-200' : 'hover:bg-slate-50 text-slate-600'}`}>
                                {isPaused ? 'RESUME' : 'PAUSE'}
                            </button>
                            <button onClick={() => setLogs([])} className="text-xs font-bold border px-3 py-1 rounded hover:bg-slate-50 text-slate-600">
                                CLEAR
                            </button>
                        </div>
                        <button onClick={() => { if (logContainerRef.current) logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight; }} className="text-xs font-bold border px-3 py-1 rounded hover:bg-slate-50 text-slate-600">
                            ↓ 최하단
                        </button>
                    </div>

                    <div className="bg-[#242b38] text-white px-3 py-1.5 text-xs font-bold tracking-wider">빠른 지시</div>
                    <div className="p-3 bg-white border-t border-slate-200">
            <textarea
                className="w-full border border-slate-200 rounded p-2 text-sm resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-24 mb-2"
                placeholder="Enter 키로 빠른 지시 전송 (Shift+Enter는 줄바꿈)"
                value={quickCommand}
                onChange={(e) => setQuickCommand(e.target.value)}
                onKeyDown={handleKeyDown}
            ></textarea>
                        <button onClick={handleSendCommand} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded text-sm transition-colors shadow-sm">
                            전송
                        </button>
                    </div>

                    <div className="p-3 border-t border-slate-200 bg-slate-50 font-mono text-[10px] text-slate-600">
                        <div className="flex justify-between mb-1">
                            <span>CPU: [████░░░░░░]</span><span className="text-emerald-500 font-bold">48%</span>
                        </div>
                        <div className="flex justify-between">
                            <span>MEM: [██████░░░░]</span><span className="text-emerald-500 font-bold">64%</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}