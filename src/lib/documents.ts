import { existsSync } from "node:fs";
import { join } from "node:path";
import { personal } from "@/data/personal";

export function getCvUrl() {
  const file = personal.cvFile;
  if (!file || !/^[\w-][\w.-]*\.pdf$/i.test(file)) return null;
  return existsSync(join(process.cwd(), "public", "documents", file))
    ? `/documents/${encodeURIComponent(file)}`
    : null;
}
