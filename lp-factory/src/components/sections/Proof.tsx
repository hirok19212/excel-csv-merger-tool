import { Container } from "@/components/ui/Container";
import type { Content } from "@/lib/content";

export function Proof({ content }: { content: Content }) {
  return (
    <section>
      <Container>
        <h2 className="text-2xl font-semibold">実績・信頼</h2>
        <ul className="mt-4 space-y-3">
          {content.proof.items.map((item, i) => (
            <li key={`${item.type}-${i}`} className="rounded-lg border bg-white p-4 text-slate-700">
              <span className="mr-2 rounded bg-slate-100 px-2 py-1 text-xs">{item.type}</span>
              {item.text}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
