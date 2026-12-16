import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Source_Sans_3 } from "next/font/google";
import { AppShell } from "@/features/shell/app-shell";
import { appDescription, appName } from "@/config/app";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-source-sans",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: appName,
    template: `%s — ${appName}`,
  },
  description: appDescription,
};

const densityScript = `(function(){try{var d=localStorage.getItem("fr.density");if(d==="compact")document.documentElement.dataset.density="compact";if(localStorage.getItem("fr.showReason")==="0")document.documentElement.dataset.reason="hidden";}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${sourceSans.variable} h-full`}>
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: densityScript }} />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
