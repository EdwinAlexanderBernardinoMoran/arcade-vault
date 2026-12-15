import Link from "next/link";
import type { ComponentProps } from "react";

// Primitiva de botón: encapsula las clases globales `.btn` de globals.css
// (variantes de color y tamaños) para no repetir strings sueltos. Las
// utilidades de layout puntuales (márgenes, ancho) entran por `className`.

export type ButtonVariant = "primary" | "magenta" | "yellow" | "ghost";
export type ButtonSize = "md" | "lg" | "xl";

interface StyleProps {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "",
  magenta: "magenta",
  yellow: "yellow",
  ghost: "ghost",
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  md: "",
  lg: "lg",
  xl: "xl",
};

export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: StyleProps & { readonly className?: string } = {}): string {
  return ["btn", VARIANT_CLASS[variant], SIZE_CLASS[size], className]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: StyleProps & ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size, className })}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: StyleProps & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClass({ variant, size, className })} {...props} />
  );
}
