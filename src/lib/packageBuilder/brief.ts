import { formatDate, formatTime, pkr, type Quote } from "./pricing";

/** Plain-text WhatsApp brief for the Dignitas desk. */
export function buildBrief(q: Quote, link: string): string {
  const lines: string[] = ["Assalam o Alaikum. We would like to book through Dignitas.", ""];
  for (const d of q.days.filter((x) => x.covered)) {
    const when = d.date ? formatDate(d.date) : "date to confirm";
    const moments = d.ticked === 1 ? "1 moment" : `${d.ticked} moments`;
    lines.push(`${d.day.title}, ${when}, ${formatTime(d.start)} to ${formatTime(d.end)}: ${moments}`);
  }
  lines.push("");
  for (const l of q.lines) lines.push(`${l.label}${l.detail ? ` (${l.detail})` : ""}: ${l.from ? "from " : ""}${pkr(l.amount)}`);
  lines.push("", `Estimate: ${q.from ? "from " : ""}${pkr(q.total)}`, "", `Configuration: ${link}`);
  return lines.join("\n");
}
