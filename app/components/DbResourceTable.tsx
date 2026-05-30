// app/components/DbResourceTable.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { DbResourceInfo } from '../mock/dbData';

export default function DbResourceTable() {
    const [data, setData] = useState<DbResourceInfo[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    // 백엔드 API 호출 함수
    useEffect(() => {
        const fetchDbResources = async () => {
            setIsLoading(true);
            try {
                // 검색어를 쿼리 파라미터로 백엔드에 전달
                const response = await fetch(`/api/db?search=${searchTerm}`);
                if (!response.ok) throw new Error('API 요청 실패');

                const result = await response.json();
                setData(result);
            } catch (error) {
                console.error("데이터를 불러오는데 실패했습니다.", error);
            } finally {
                setIsLoading(false);
            }
        };

        // 검색어 입력 시 API 과호출 방지 (디바운스 적용)
        const delayDebounceFn = setTimeout(() => {
            fetchDbResources();
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]); // 검색어가 바뀔 때마다 실행

    return (
        <article className="bg-white border rounded-sm shadow-sm flex flex-col h-full border-t-4 border-t-blue-500">
            <div className="p-4 flex-grow">
                {/* 상단 타이틀 및 검색 필터 영역 */}
                <div className="flex justify-between items-center mb-3 gap-2">
                    <h3 className="font-bold text-md text-gray-800 whitespace-nowrap">공통 자원 DB</h3>
                    <div className="relative w-full max-w-[150px]">
                        <input
                            type="text"
                            placeholder="DB명 검색..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* 데이터 테이블 */}
                <div className="overflow-x-auto min-h-[180px]">
                    {isLoading ? (
                        <div className="flex justify-center items-center h-32 text-sm text-blue-500 font-bold">
                            <span className="animate-pulse">데이터를 불러오는 중...</span>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                            <tr className="border-y text-xs text-gray-500 bg-gray-50/50">
                                <th className="py-2 px-2 font-medium">DB 구분</th>
                                <th className="py-2 px-2 font-medium">자원 유형</th>
                                <th className="py-2 px-2 font-medium text-center">값/상태</th>
                            </tr>
                            </thead>
                            <tbody className="text-xs text-gray-700">
                            {data.length > 0 ? (
                                data.map((item) => (
                                    <tr key={item.id} className="border-b hover:bg-slate-50 transition-colors">
                                        <td className="py-2 px-2 font-bold whitespace-nowrap">{item.dbType}</td>
                                        <td className="py-2 px-2 text-gray-500 leading-tight min-w-[120px] line-clamp-2">{item.resourceType}</td>
                                        <td className="py-2 px-2 text-center font-medium">
                        <span className={item.valueOrStatus === 'Premium' ? 'text-blue-600 bg-blue-50 px-1 py-0.5 rounded' : 'text-gray-800'}>
                          {item.valueOrStatus}
                        </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="py-6 text-center text-gray-400">검색 결과가 없습니다.</td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* 하단 퀵 버튼 영역 */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
                    <button className="flex flex-col items-center justify-center p-2 border rounded hover:border-blue-400 hover:bg-blue-50 transition-all group">
                        <span className="text-xl mb-1 opacity-80 group-hover:opacity-100">❓</span>
                        <span className="text-[10px] font-bold text-gray-700">문제은행</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-2 border rounded hover:border-blue-400 hover:bg-blue-50 transition-all group">
                        <span className="text-xl mb-1 opacity-80 group-hover:opacity-100">📘</span>
                        <span className="text-[10px] font-bold text-gray-700">교재 마스터</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-2 border rounded hover:border-blue-400 hover:bg-blue-50 transition-all group">
                        <span className="text-xl mb-1 opacity-80 group-hover:opacity-100">📋</span>
                        <span className="text-[10px] font-bold text-gray-700">커리큘럼</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-2 border rounded hover:border-blue-400 hover:bg-blue-50 transition-all group">
                        <span className="text-xl mb-1 opacity-80 group-hover:opacity-100">📁</span>
                        <span className="text-[10px] font-bold text-gray-700">콘텐츠</span>
                    </button>
                </div>
            </div>
        </article>
    );
}