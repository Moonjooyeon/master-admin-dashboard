// app/api/sites/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// 1. 활성 사이트 목록 조회 (GET)
export async function GET() {
    try {
        const sites = await prisma.site.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(sites);
    } catch (error) {
        return NextResponse.json({ error: "데이터 조회 실패" }, { status: 500 });
    }
}

// 2. 새 사이트 생성 (POST)
export async function POST(request: Request) {
    try {
        const body = await request.json();

        // DB에 새 사이트 데이터 Insert
        const newSite = await prisma.site.create({
            data: {
                name: body.name,
                domain: body.domain,
                status: body.status,
            }
        });

        return NextResponse.json(newSite);
    } catch (error) {
        return NextResponse.json({ error: "사이트 생성 실패" }, { status: 500 });
    }
}