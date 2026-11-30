import { createHash } from "crypto";

// "impressão digital" dos dados: se o navegador já tem esta versão, o servidor não manda tudo de novo
export const versaoDe = (obj) => createHash("sha1").update(JSON.stringify(obj)).digest("base64url").slice(0, 16);

// "02/10/2026" | "2026-10-02" | "02/10/2026 14:00" -> "2026-10-02"
export function dataIso(s) {
  s = String(s ?? "").trim();
  let m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : "";
}
