import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  children,
  variant = "primary",
  style,
  ...props
}: PropsWithChildren<ButtonProps>) {
  const background =
    variant === "primary"
      ? "linear-gradient(135deg, var(--blue), var(--blue-electric))"
      : variant === "danger"
        ? "rgba(239, 68, 68, 0.14)"
        : "var(--bg-muted)";
  const color =
    variant === "primary" ? "#03101c" : variant === "danger" ? "#fecaca" : "var(--text)";

  return (
    <button
      {...props}
      style={{
        alignItems: "center",
        border: variant === "primary" ? 0 : "1px solid var(--border-strong)",
        borderRadius: 8,
        display: "inline-flex",
        gap: 8,
        justifyContent: "center",
        padding: "10px 14px",
        background,
        color,
        fontSize: 13,
        fontWeight: 800,
        cursor: props.disabled ? "not-allowed" : "pointer",
        opacity: props.disabled ? 0.55 : 1,
        ...style
      }}
    >
      {children}
    </button>
  );
}
