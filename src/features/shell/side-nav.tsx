"use client";

import { usePathname } from "next/navigation";
import { NavLinks } from "@/features/shell/nav-links";

export function SideNav() {
  return <NavLinks pathname={usePathname()} />;
}
