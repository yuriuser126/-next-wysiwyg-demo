import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "WYSIWYG Demo",
  description: "React Hook Form + Zod + React Quill로 만든 Next.js 데모",
};

// App Router에서 모든 페이지를 감싸는 루트 레이아웃.
// 공통 CSS 로드와 <html>/<body> 스켈레톤을 제공한다.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
