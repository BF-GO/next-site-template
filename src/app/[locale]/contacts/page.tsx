import { getTranslations } from "next-intl/server";
import { PageTemplate } from "@/components/shared/page-template";
import { routeConfig } from "@/config/routes";
import { type AppLocale } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.contacts.meta" });

  return buildPageMetadata({
    locale: locale as AppLocale,
    title: t("title"),
    description: t("description"),
    pathname: routeConfig.contacts,
  });
}

export default async function ContactsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.contacts" });
  const common = await getTranslations({ locale, namespace: "common" });

  return (
    <PageTemplate
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
      highlightsTitle={common("highlightsTitle")}
      highlights={[
        {
          title: t("highlights.first.title"),
          description: t("highlights.first.description"),
        },
        {
          title: t("highlights.second.title"),
          description: t("highlights.second.description"),
        },
        {
          title: t("highlights.third.title"),
          description: t("highlights.third.description"),
        },
      ]}
    />
  );
}
