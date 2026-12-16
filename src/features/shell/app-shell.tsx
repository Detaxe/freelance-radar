import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { DataOriginNote } from "@/features/shell/data-origin-note";
import { MobileBar } from "@/features/shell/mobile-bar";
import { NavLinks } from "@/features/shell/nav-links";
import { SideNav } from "@/features/shell/side-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app">
      <a className="skip" href="#content">
        К содержанию
      </a>
      <aside className="rail">
        <p className="wordmark">
          <Link href="/">Freelance Radar</Link>
        </p>
        <p className="rail-purpose">Заказы на сайты и веб-приложения</p>
        <Suspense fallback={<NavLinks pathname={null} />}>
          <SideNav />
        </Suspense>
        <Suspense fallback={<p className="origin-note">Источник данных…</p>}>
          <DataOriginNote />
        </Suspense>
      </aside>
      <div className="workspace">
        <Suspense
          fallback={
            <div className="mobile-bar">
              <Link href="/" className="mobile-brand">
                Freelance Radar
              </Link>
            </div>
          }
        >
          <MobileBar />
        </Suspense>
        <main id="content">{children}</main>
      </div>
    </div>
  );
}
