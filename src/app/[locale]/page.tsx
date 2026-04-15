import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HomeFeatureGrid } from "@/components/sections/home-feature-grid";
import { routeConfig } from "@/config/routes";
import { type AppLocale } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return buildPageMetadata({
    locale: locale as AppLocale,
    title: t("title"),
    description: t("description"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const common = await getTranslations({ locale, namespace: "common" });

  return (
    <section className="space-y-12">
      <div className="border-border/70 bg-card/80 rounded-[2rem] border px-6 py-10 shadow-sm backdrop-blur sm:px-10 sm:py-14">
        <div className="max-w-3xl space-y-6">
          <Badge variant="outline">{t("eyebrow")}</Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {t("title")}
          </h1>
          <p className="text-muted-foreground text-lg leading-8">
            {t("description")}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={routeConfig.features}>
                {t("primaryCta")}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={routeConfig.contacts}>{t("secondaryCta")}</Link>
            </Button>
          </div>
        </div>
      </div>

      <HomeFeatureGrid
        title={t("gridTitle")}
        description={t("gridDescription")}
        ctaLabel={common("openPage")}
        cards={[
          {
            href: routeConfig.about,
            title: t("cards.about.title"),
            description: t("cards.about.description"),
          },
          {
            href: routeConfig.features,
            title: t("cards.features.title"),
            description: t("cards.features.description"),
          },
          {
            href: routeConfig.pricing,
            title: t("cards.pricing.title"),
            description: t("cards.pricing.description"),
          },
          {
            href: routeConfig.blog,
            title: t("cards.blog.title"),
            description: t("cards.blog.description"),
          },
          {
            href: routeConfig.contacts,
            title: t("cards.contacts.title"),
            description: t("cards.contacts.description"),
          },
        ]}
      />
    </section>
  );
}
