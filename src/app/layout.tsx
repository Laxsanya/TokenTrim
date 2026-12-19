import type { ReactNode } from "react";
import "./globals.css";
export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"), title: "TokenTrim — cut your LLM bill", description: "See what your LLM workload costs and how much you could save." };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
