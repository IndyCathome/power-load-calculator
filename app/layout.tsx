import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ระบบคำนวณโหลดไฟฟ้าในบ้าน",
  description:
    "คำนวณกำลังไฟ (P), กระแส (I), ความต้านทาน (R), พลังงาน kWh/เดือน และค่าไฟ บาท/เดือน",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={notoSansThai.className}>
      <body>{children}</body>
    </html>
  );
}