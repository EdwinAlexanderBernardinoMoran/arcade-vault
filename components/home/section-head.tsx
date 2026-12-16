export function SectionHead({
  kicker,
  title,
  tone,
}: {
  readonly kicker: string; // p. ej. "// 01"
  readonly title: string;
  readonly tone: "cyan" | "magenta" | "yellow" | "green";
}) {
  return (
    <div className="section-head">
      <div className={`kicker pixel neon-${tone}`}>{kicker}</div>
      <h2 className="section-title">{title}</h2>
      <div className="section-rule" />
    </div>
  );
}
