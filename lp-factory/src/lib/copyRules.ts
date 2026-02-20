export const DEFAULT_BANNED = ["絶対", "100%", "業界No.1", "誰でも", "確実に"];

export function collectText(obj: unknown): string[] {
  const out: string[] = [];
  const walk = (v: unknown): void => {
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(obj);
  return out;
}
