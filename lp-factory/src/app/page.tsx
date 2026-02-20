import { Benefits } from "@/components/sections/Benefits";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Problem } from "@/components/sections/Problem";
import { Proof } from "@/components/sections/Proof";
import { Solution } from "@/components/sections/Solution";
import { loadContent } from "@/lib/content";
import { sectionOrder } from "@/lib/sections";

export default function HomePage() {
  const content = loadContent();

  return (
    <main>
      <div className="sr-only">{sectionOrder.join(",")}</div>
      <Hero content={content} />
      <Problem content={content} />
      <Solution content={content} />
      <Benefits content={content} />
      <Proof content={content} />
      <Pricing content={content} />
      <FAQ content={content} />
      <CTA content={content} />
    </main>
  );
}
