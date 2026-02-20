import fs from "node:fs";
import { ContentSchema } from "../src/lib/content";

const raw = fs.readFileSync("content.json", "utf-8");
const json = JSON.parse(raw);

try {
  ContentSchema.parse(json);
  console.log("VALIDATE: PASS");
  process.exit(0);
} catch (e: any) {
  console.error("VALIDATE: FAIL");
  console.error(e?.errors ?? e);
  process.exit(1);
}
