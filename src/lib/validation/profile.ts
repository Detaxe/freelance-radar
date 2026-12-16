import { z } from "zod";
import { opportunityCategories, type OpportunityCategory, type PortfolioLink } from "@/types/domain";
import { isHttpUrl, splitList } from "@/lib/validation/lists";

const categorySet = new Set<string>(opportunityCategories);

export type ProfileInput = {
  displayName: string;
  specialization: string;
  technologies: string[];
  skills: string[];
  experienceSummary: string;
  portfolioLinks: PortfolioLink[];
  preferredCategories: OpportunityCategory[];
};

export function parseProfileForm(formData: FormData):
  | { ok: true; value: ProfileInput }
  | { ok: false; fieldErrors: Record<string, string> } {
  const fieldErrors: Record<string, string> = {};
  const displayName = String(formData.get("displayName") ?? "").trim();
  const specialization = String(formData.get("specialization") ?? "").trim();
  const experienceSummary = String(formData.get("experienceSummary") ?? "").trim();
  const technologies = splitList(String(formData.get("technologies") ?? ""), "comma");
  const skills = splitList(String(formData.get("skills") ?? ""), "comma");

  const nameCheck = z.string().min(1).max(80).safeParse(displayName);
  if (!nameCheck.success) {
    fieldErrors.displayName = "Укажите, как подписывать профиль. До 80 знаков.";
  }
  if (specialization.length > 160) {
    fieldErrors.specialization = "Специализация длиннее 160 знаков.";
  }
  if (experienceSummary.length > 4000) {
    fieldErrors.experienceSummary = "Опыт длиннее 4000 знаков.";
  }
  if (technologies.length > 30 || technologies.some((item) => item.length > 40)) {
    fieldErrors.technologies = "Не больше 30 технологий, каждая до 40 знаков.";
  }
  if (skills.length > 30 || skills.some((item) => item.length > 40)) {
    fieldErrors.skills = "Не больше 30 навыков, каждый до 40 знаков.";
  }

  const portfolioLinks: PortfolioLink[] = [];
  for (let index = 0; index < 3; index += 1) {
    const label = String(formData.get(`portfolioLabel${index}`) ?? "").trim();
    const url = String(formData.get(`portfolioUrl${index}`) ?? "").trim();
    if (!label && !url) continue;
    if (!label || label.length > 80) {
      fieldErrors[`portfolioLabel${index}`] = "У ссылки нужно название до 80 знаков.";
    }
    if (!url || url.length > 300 || !isHttpUrl(url)) {
      fieldErrors[`portfolioUrl${index}`] =
        "Нужна полная ссылка http:// или https://, до 300 знаков.";
    }
    if (!fieldErrors[`portfolioLabel${index}`] && !fieldErrors[`portfolioUrl${index}`]) {
      portfolioLinks.push({ label, url });
    }
  }

  const preferredCategories = formData
    .getAll("preferredCategories")
    .map(String)
    .filter((item): item is OpportunityCategory => categorySet.has(item));
  if (preferredCategories.length === 0) {
    fieldErrors.preferredCategories = "Отметьте хотя бы один тип заказа.";
  }

  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors };
  return {
    ok: true,
    value: {
      displayName,
      specialization,
      technologies,
      skills,
      experienceSummary,
      portfolioLinks,
      preferredCategories,
    },
  };
}
