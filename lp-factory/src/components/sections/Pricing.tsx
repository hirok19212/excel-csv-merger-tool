import { Container } from "@/components/ui/Container";
import type { Content } from "@/lib/content";

export function Pricing({ content }: { content: Content }) {
  return (
    <section className="bg-white">
      <Container>
        <h2 className="text-2xl font-semibold">価格</h2>
        <p className="mt-3 text-3xl font-bold">{content.offer.price}</p>
        <p className="mt-2 text-slate-700">保証: {content.offer.guarantee}</p>
      </Container>
    </section>
  );
}
