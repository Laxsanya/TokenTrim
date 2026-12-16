import type { ReactNode } from "react";
import "./globals.css";
export const metadata = { title: "TokenTrim — cut your LLM bill", description: "See what your LLM workload costs and how much you could save." };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
