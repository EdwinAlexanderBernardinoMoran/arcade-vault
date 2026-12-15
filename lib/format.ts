const scoreFormat = new Intl.NumberFormat("es-ES");
// "12.4K" / "18.0K": compacto con un decimal fijo, como en el diseño.
const compactFormat = new Intl.NumberFormat("en", {
  notation: "compact",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export const formatScore = (value: number): string => scoreFormat.format(value);
export const formatCompact = (value: number): string =>
  compactFormat.format(value);
