// src/app/layout.tsx
import { Inter } from "next/font/google"; // Geist 대신 Inter를 가져옵니다.
import "./globals.css";

// 폰트 설정 (Next.js 14 표준)
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Pokemon Global Store",
  description: "Manage your pokemon card inventory",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* className에 inter.className을 넣어줘야 적용됩니다. */}
      <body className={inter.className}>{children}</body>
    </html>
  );
}