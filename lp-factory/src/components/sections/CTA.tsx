import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Content } from "@/lib/content";

export function CTA({ content }: { content: Content }) {
  return (
    <section className="bg-slate-900 text-white">
      <Container>
        <h2 className="text-2xl font-semibold">まずは現状を確認しましょう</h2>
        <p className="mt-3 text-slate-200">無料で課題の優先順位を整理します。</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={content.cta.primaryHref}>{content.cta.primaryText}</Button>
          {content.cta.secondaryHref ? <Button href={content.cta.secondaryHref}>{content.cta.secondaryText}</Button> : null}
        </div>
      </Container>
    </section>
  );
}
