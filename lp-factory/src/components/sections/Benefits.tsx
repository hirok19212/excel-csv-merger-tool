import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Content } from "@/lib/content";

export function Benefits({ content }: { content: Content }) {
  return (
    <section className="bg-white">
      <Container>
        <h2 className="text-2xl font-semibold">導入メリット</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {content.sections.benefits.map((benefit) => (
            <li key={benefit} className="rounded-lg border p-4 text-slate-700">
              {benefit}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href={content.cta.primaryHref}>{content.cta.primaryText}</Button>
        </div>
      </Container>
    </section>
  );
}
