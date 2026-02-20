import { Container } from "@/components/ui/Container";
import type { Content } from "@/lib/content";

export function FAQ({ content }: { content: Content }) {
  return (
    <section>
      <Container>
        <h2 className="text-2xl font-semibold">よくある質問</h2>
        <div className="mt-4 space-y-4">
          {content.sections.faq.map((item) => (
            <div key={item.q} className="rounded-lg border bg-white p-4">
              <p className="font-semibold">Q. {item.q}</p>
              <p className="mt-2 text-slate-700">A. {item.a}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
