// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Master Admin Engine", // 탭 이름도 기획서에 맞게 변경
  description: "20+ 멀티 사이트 빌더 통합 관제",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      // suppressHydrationWarning을 추가하여 확장 프로그램 충돌 경고를 방지합니다.
      <html lang="ko" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
      </html>
  );
}