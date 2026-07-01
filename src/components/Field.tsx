import type {
  InputHTMLAttributes,
  PropsWithChildren,
  SelectHTMLAttributes,
  TextareaHTMLAttributes
} from "react";

export function Field({ label, children }: PropsWithChildren<{ label: string }>) {
  return (
    <label style={{ display: "grid", gap: 7, color: "var(--text-muted)", fontSize: 12 }}>
      <span>{label}</span>
      {children}
    </label>
  );
}

const controlStyle = {
  width: "100%",
  border: "1px solid var(--border-strong)",
  borderRadius: 8,
  background: "#070b14",
  color: "var(--text)",
  padding: "10px 11px",
  outline: "none"
};

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} style={{ ...controlStyle, ...props.style }} />;
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} style={{ ...controlStyle, ...props.style }} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} style={{ ...controlStyle, minHeight: 110, ...props.style }} />;
}
