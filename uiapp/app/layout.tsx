import type { Metadata } from "next";
import { DM_Sans} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
const appFont=DM_Sans({
  subsets:['Latin']
})
export const metadata: Metadata = {
  title: "genui",
  description: "Generate high quality ui ux",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={appFont.className}
      >
        {children}
      </body>
    </html>
  );
}
