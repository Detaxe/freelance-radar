import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export default function NotFound() {
  return (
    <div className="page">
      <PageHeader title="Страница не найдена" lede="Такого раздела в Freelance Radar нет." />
      <p>
        <Link href="/">На обзор</Link>
        {" · "}
        <Link href="/opportunities">К заказам</Link>
      </p>
    </div>
  );
}
