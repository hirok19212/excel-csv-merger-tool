import fs from "node:fs";
import { ContentSchema } from "../src/lib/content";
import { collectText, DEFAULT_BANNED } from "../src/lib/copyRules";

const json = JSON.parse(fs.readFileSync("content.json", "utf-8"));
const c = ContentSchema.parse(json);

const errors: string[] = [];

const banned = Array.from(new Set([...DEFAULT_BANNED, ...(c.compliance.bannedPhrases ?? [])]));
const allText = collectText(c).join("\n");
const hit = banned.filter((p) => allText.includes(p));
if (hit.length) errors.push(`BANNED_PHRASES: ${hit.join(", ")}`);

const mustHaveCtas = 3;
const ctaMentions = (allText.match(new RegExp(c.cta.primaryText, "g")) ?? []).length;
if (ctaMentions < mustHaveCtas) {
  errors.push(`CTA_MENTIONS_TOO_FEW: ${ctaMentions} < ${mustHaveCtas}`);
}

if (c.proof.items.length < 1) errors.push("PROOF_TOO_FEW");
if (c.sections.faq.length < 3) errors.push("FAQ_TOO_FEW");
if (c.sections.benefits.length < 3) errors.push("BENEFITS_TOO_FEW");

const links = [c.cta.primaryHref, c.cta.secondaryHref].filter(Boolean);
for (const link of links) {
  if (!/^https?:\/\//.test(link)) {
    errors.push(`INVALID_LINK: ${link}`);
  }
}

if (errors.length) {
  console.error("QA: FAIL");
  errors.forEach((e) => console.error(" -", e));
  process.exit(1);
}

console.log("QA: PASS");
