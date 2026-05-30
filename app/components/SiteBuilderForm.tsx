// app/components/SiteBuilderForm.tsx
import React, { useState } from 'react';

interface SiteBuilderFormProps {
    onAddSite: (domain: string) => void;
}

export default function SiteBuilderForm({ onAddSite }: SiteBuilderFormProps) {
    const [domain, setDomain] = useState('');

    const handleBuild = () => {
        if (!domain.trim()) {
            alert('도메인 주소를 입력해주세요!');
            return;
        }
        onAddSite(domain);
        setDomain(''); // 입력 후 폼 초기화
    };

    return (
        <article className="bg-white border rounded shadow-sm p-4 border-t-4 border-t-green-500 flex flex-col h-full">
            <h3 className="font-bold text-md mb-3 border-b pb-2">새 사이트 생성 (마법사)</h3>
            <form className="space-y-4 text-sm flex-grow">
                <div>
                    <label className="block mb-1 font-semibold text-gray-700">도메인 주소 (DNS 설정)</label>
                    <input
                        type="text"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="kr-test.domain.com"
                    />
                </div>
                <div>
                    <label className="block mb-1 font-semibold text-gray-700">모듈 지정</label>
                    <div className="grid grid-cols-2 gap-2 bg-gray-50 p-2 rounded border">
                        <label className="flex items-center space-x-2"><input type="checkbox" className="rounded" defaultChecked /> <span>AI Translating</span></label>
                        <label className="flex items-center space-x-2"><input type="checkbox" className="rounded" /> <span>Work Order Edit</span></label>
                        <label className="flex items-center space-x-2"><input type="checkbox" className="rounded" defaultChecked /> <span>Platform Core</span></label>
                        <label className="flex items-center space-x-2"><input type="checkbox" className="rounded" /> <span>Site Contents</span></label>
                    </div>
                </div>
            </form>
            <button
                type="button"
                onClick={handleBuild}
                className="w-full bg-blue-600 text-white font-bold py-2.5 rounded mt-4 hover:bg-blue-700 transition-colors"
            >
                🚀 사이트 즉시 빌드 및 중앙 인프라 배포
            </button>
        </article>
    );
}