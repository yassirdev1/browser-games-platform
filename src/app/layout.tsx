import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Arcade — Play something great", description: "A little corner of the internet for classic browser games." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
