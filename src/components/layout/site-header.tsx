import { getTranslations } from "next-intl/server";
import { siteNavigation } from "@/config/navigation";
import { siteConfig, type AppLocale } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { LocaleSwitcher } from "./locale-switcher";

export async function SiteHeader({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "navigation" });

  return (
    <header className="border-border/60 bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 font-semibold tracking-wide"
          >
            <span className="bg-foreground text-background flex size-10 items-center justify-center rounded-full">
              ST
            </span>
            <span>{siteConfig.name}</span>
          </Link>

          <LocaleSwitcher />
        </div>

        <nav className="flex flex-wrap gap-2">
          {siteNavigation.map((item) => (
            <Button key={item.href} variant="ghost" asChild>
              <Link href={item.href}>{t(item.labelKey)}</Link>
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}
