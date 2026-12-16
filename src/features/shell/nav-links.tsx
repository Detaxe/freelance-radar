import Link from "next/link";
import { navigation } from "@/config/navigation";

export function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string | null;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Разделы">
      <ul className="nav-list">
        {navigation.map((item) => {
          const current =
            pathname !== null &&
            (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href));
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className="nav-link"
                aria-current={current ? "page" : undefined}
                onClick={onNavigate}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
