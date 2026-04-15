import { ArrowRight } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { routeConfig } from "@/config/routes";
import { Link } from "@/i18n/navigation";

type FeatureCard = {
  href: (typeof routeConfig)[keyof typeof routeConfig];
  title: string;
  description: string;
};

export function HomeFeatureGrid({
  title,
  description,
  ctaLabel,
  cards,
}: {
  title: string;
  description: string;
  ctaLabel: string;
  cards: FeatureCard[];
}) {
  return (
    <div className="space-y-4">
      <div className="max-w-3xl space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="text-muted-foreground">{description}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((item) => (
          <Card key={item.href} className="h-full">
            <CardHeader className="flex h-full flex-col justify-between gap-4">
              <div className="space-y-2">
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </div>

              <Button asChild variant="ghost" className="w-fit px-0">
                <Link href={item.href}>
                  {ctaLabel}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
