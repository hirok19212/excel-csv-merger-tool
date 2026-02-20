import { Container } from "@/components/ui/Container";
import type { Content } from "@/lib/content";

export function Solution({ content }: { content: Content }) {
  return (
    <section>
      <Container>
        <h2 className="text-2xl font-semibold">解決策</h2>
        <p className="mt-3 text-slate-700">{content.offer.promise}</p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
          {content.audience.differentiators.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
