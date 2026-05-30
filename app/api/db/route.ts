// app/api/db/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma'; // 우리가 만든 prisma 인스턴스 불러오기

export async function GET(request: Request) {
    try {
        // 1. 클라이언트에서 보낸 검색어(Query Parameter) 추출
        const { searchParams } = new URL(request.url);
        const search = searchParams.get('search')?.toLowerCase() || '';

        // 2. Prisma를 사용해 실제 DB에서 데이터 조회 (검색어가 있으면 필터링)
        const resources = await prisma.resourceDb.findMany({
            where: search ? {
                OR: [
                    { dbType: { contains: search } },
                    { resourceType: { contains: search } }
                ]
            } : undefined,
            orderBy: { createdAt: 'desc' } // 최신 생성순 정렬
        });

        // 네트워크 지연 시뮬레이션 (API 로딩 UI를 보여주기 위해 0.3초 대기)
        await new Promise((resolve) => setTimeout(resolve, 300));

        // 3. 조회된 데이터를 JSON 형태로 응답
        return NextResponse.json(resources);

    } catch (error) {
        console.error("DB 조회 에러:", error);
        return NextResponse.json({ error: "데이터를 불러오는데 실패했습니다." }, { status: 500 });
    }
}