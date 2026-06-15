import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100dvh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--paper)",
      fontFamily: "var(--font-mono)",
      textAlign: "center",
      padding: 24,
    }}>
      <div style={{
        fontSize: "clamp(4rem, 10vw, 10rem)",
        fontWeight: 900,
        letterSpacing: "-0.06em",
        lineHeight: 0.85,
        textTransform: "uppercase",
        color: "var(--ink)",
        marginBottom: 16,
      }}>
        404
      </div>
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.75rem",
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "var(--ink-muted)",
        marginBottom: 32,
      }}>
        [ PAGE NOT FOUND ]
      </div>
      <Link
        href="/"
        style={{
          display: "inline-flex",
          padding: "14px 28px",
          border: "var(--border-w) solid var(--ink)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--paper)",
          background: "var(--ink)",
          textDecoration: "none",
        }}
      >
        [ RETURN HOME ]
      </Link>
    </div>
  );
}
