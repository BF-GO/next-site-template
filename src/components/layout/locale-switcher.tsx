"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("localeSwitcher");

  return (
    <div
      className="border-border/70 bg-background/70 inline-flex items-center gap-1 rounded-full border p-1 text-sm"
      aria-label={t("label")}
    >
      {routing.locales.map((entry) => {
        const isActive = entry === locale;

        return (
          <Link
            key={entry}
            href={pathname}
            locale={entry}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full px-3 py-1.5 transition-colors",
              isActive
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {t(entry)}
          </Link>
        );
      })}
    </div>
  );
}
