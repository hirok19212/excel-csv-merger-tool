import { Container } from "@/components/ui/Container";
import type { Content } from "@/lib/content";

export function Problem({ content }: { content: Content }) {
  return (
    <section className="bg-white">
      <Container>
        <h2 className="text-2xl font-semibold">こんな課題はありませんか？</h2>
        <p className="mt-2 text-slate-700">{content.audience.situation}</p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
          {content.audience.pains.map((pain) => (
            <li key={pain}>{pain}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
