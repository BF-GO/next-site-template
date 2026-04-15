import { getTranslations } from "next-intl/server";
import { siteConfig, type AppLocale } from "@/config/site";

export async function SiteFooter({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "footer" });

  return (
    <footer className="border-border/60 bg-background/80 border-t">
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm sm:px-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl leading-6">{t("description")}</p>
        <p>
          {new Date().getFullYear()} {siteConfig.name}. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
