import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Content } from "@/lib/content";

export function Hero({ content }: { content: Content }) {
  return (
    <section>
      <Container>
        <p className="mb-2 text-sm text-slate-500">{content.project.name}</p>
        <h1 className="text-3xl font-bold md:text-5xl">{content.offer.headline}</h1>
        <p className="mt-4 text-lg text-slate-700">{content.offer.subheadline}</p>
        <p className="mt-3 text-slate-600">{content.offer.promise}</p>
        <div className="mt-6 flex gap-3">
          <Button href={content.cta.primaryHref}>{content.cta.primaryText}</Button>
        </div>
      </Container>
    </section>
  );
}
