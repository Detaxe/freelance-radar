"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NavLinks } from "@/features/shell/nav-links";

export function MobileBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-bar">
      <Link href="/" className="mobile-brand">
        Freelance Radar
      </Link>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="menu-trigger">Меню</SheetTrigger>
        <SheetContent side="left" className="w-full max-w-[18rem] border-line bg-rail text-ink shadow-none">
          <SheetHeader>
            <SheetTitle>Разделы</SheetTitle>
          </SheetHeader>
          <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  );
}
