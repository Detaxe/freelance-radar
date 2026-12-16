import { Suspense } from "react";
import { DashboardView, ReadError } from "@/features/dashboard/dashboard-view";
import { readWorkspace } from "@/lib/data/repository";

export const metadata = { title: "Обзор" };

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="page-status">Читаем заказы и проверки…</p>}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  const workspace = await readWorkspace();
  if (!workspace.ok) return <ReadError message={workspace.error} />;
  return <DashboardView workspace={workspace} />;
}
