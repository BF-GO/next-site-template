import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Highlight = {
  title: string;
  description: string;
};

type PageTemplateProps = {
  eyebrow: string;
  title: string;
  description: string;
  highlightsTitle: string;
  highlights: Highlight[];
};

export function PageTemplate({
  eyebrow,
  title,
  description,
  highlightsTitle,
  highlights,
}: PageTemplateProps) {
  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <Badge variant="outline">{eyebrow}</Badge>
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="text-muted-foreground text-lg leading-8">
            {description}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          {highlightsTitle}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
