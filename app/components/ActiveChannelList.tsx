// app/components/ActiveChannelList.tsx
import React from 'react';
import { ActiveSite } from '../mock/siteData';

interface ActiveChannelListProps {
    sites: ActiveSite[];
}

export default function ActiveChannelList({ sites }: ActiveChannelListProps) {
    return (
        <article className="bg-white border rounded shadow-sm p-4 border-t-4 border-t-purple-500 flex flex-col h-full">
            <div className="flex justify-between items-center border-b pb-2 mb-3">
                <h3 className="font-bold text-md">활성 홈페이지 목록</h3>
                <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-bold">최대 20개</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm flex-grow content-start">
                {sites.map((site) => (
                    <div
                        key={site.id}
                        className={`p-3 rounded text-center transition-all cursor-pointer flex items-center justify-center min-h-[48px] ${
                            site.status === 'active'
                                ? 'border border-blue-200 bg-blue-50 text-blue-800 font-semibold shadow-sm'
                                : 'border border-dashed border-gray-300 text-gray-400 bg-gray-50'
                        }`}
                    >
                        {site.name}
                    </div>
                ))}
            </div>
        </article>
    );
}