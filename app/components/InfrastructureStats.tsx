// app/components/InfrastructureStats.tsx
import React from 'react';

interface InfrastructureStatsProps {
    siteCount: number;
}

export default function InfrastructureStats({ siteCount }: InfrastructureStatsProps) {
    return (
        <article className="bg-white border rounded shadow-sm p-4 border-t-4 border-t-yellow-500 flex flex-col h-full">
            <h3 className="font-bold text-md mb-3 border-b pb-2">운영 사이트 전체 및 미리보기</h3>
            <div className="grid grid-cols-2 gap-4 text-center text-sm mb-4 flex-grow">
                <div className="bg-gray-50 border p-3 rounded flex flex-col justify-center">
                    <div className="text-gray-500 mb-1">가동 사이트 수</div>
                    <div className="font-bold text-2xl text-blue-600">{siteCount}</div>
                </div>
                <div className="bg-gray-50 border p-3 rounded flex flex-col justify-center">
                    <div className="text-gray-500 mb-1">누계 트래픽 (월)</div>
                    <div className="font-bold text-2xl text-gray-800">180 TB</div>
                </div>
                <div className="bg-gray-50 border p-3 rounded col-span-2 flex flex-col justify-center">
                    <div className="text-gray-500 mb-1">전체 매출 현황 (오늘)</div>
                    <div className="font-bold text-xl text-gray-800">1.57억</div>
                </div>
            </div>
        </article>
    );
}