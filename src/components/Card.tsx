import type { PropsWithChildren, ReactNode } from "react";

interface CardProps {
  title?: ReactNode;
  action?: ReactNode;
}

export function Card({ title, action, children }: PropsWithChildren<CardProps>) {
  return (
    <section
      style={{
        background: "rgba(10, 16, 32, 0.92)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        overflow: "hidden"
      }}
    >
      {(title || action) && (
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "15px 16px",
            borderBottom: "1px solid var(--border)"
          }}
        >
          <div style={{ fontWeight: 800 }}>{title}</div>
          {action}
        </header>
      )}
      <div style={{ padding: 16 }}>{children}</div>
    </section>
  );
}
