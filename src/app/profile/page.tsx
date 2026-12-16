import { Suspense } from "react";
import { Notice } from "@/components/notice";
import { PageHeader } from "@/components/page-header";
import { OriginBanner, ReadError } from "@/features/dashboard/dashboard-view";
import { ProfileForm } from "@/features/profile/profile-form";
import { readWorkspace } from "@/lib/data/repository";
import type { ProfileInput } from "@/lib/validation/profile";

export const metadata = { title: "Профиль" };

const blankProfile: ProfileInput = {
  displayName: "",
  specialization: "",
  technologies: [],
  skills: [],
  experienceSummary: "",
  portfolioLinks: [],
  preferredCategories: [],
};

export default function ProfilePage() {
  return (
    <Suspense fallback={<p className="page-status">Читаем профиль…</p>}>
      <ProfileContent />
    </Suspense>
  );
}

async function ProfileContent() {
  const workspace = await readWorkspace();
  if (!workspace.ok) return <ReadError message={workspace.error} />;

  const initial: ProfileInput = workspace.profile
    ? {
        displayName: workspace.profile.displayName,
        specialization: workspace.profile.specialization,
        technologies: workspace.profile.technologies,
        skills: workspace.profile.skills,
        experienceSummary: workspace.profile.experienceSummary,
        portfolioLinks: workspace.profile.portfolioLinks,
        preferredCategories: workspace.profile.preferredCategories,
      }
    : blankProfile;

  return (
    <div className="page">
      <PageHeader
        title="Профиль"
        lede="Специализация, стек и типы заказов, по которым позже будет считаться релевантность."
      />
      <OriginBanner workspace={workspace} />
      {workspace.origin === "database" && !workspace.profile ? (
        <Notice tone="empty">
          В базе профиля ещё нет. Сохранение создаст первую запись одного пользователя.
        </Notice>
      ) : null}
      <ProfileForm key={workspace.profile?.updatedAt ?? "new"} initial={initial} />
    </div>
  );
}
