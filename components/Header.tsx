import Link from "next/link";
import { getContent } from "@/lib/content";

export default function Header() {
  const content = getContent();
  const { brandLine1, brandLine2 } = content.site;

  return (
    <header className="header">
      <div className="container">
        <Link href="/" aria-label="Home" className="block">
          <div className="brand-wordmark select-none" style={{ mixBlendMode: "difference", color: "#f5f4f1" }}>
            <svg viewBox="0 0 640 150" width="100%" role="img" aria-label={`${brandLine1} ${brandLine2}`}>
              <text
                x="0"
                y="112"
                fill="currentColor"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "132px",
                  letterSpacing: "0.01em",
                }}
              >
                {brandLine1} <tspan font-style="italic">{brandLine2}</tspan>
              </text>
            </svg>
          </div>
        </Link>
        <div className="header-grid">
          <div>
            <Link href="/" className="back-btn">
              Back
            </Link>
          </div>
          <div />
          <ul className="header-link-list flex justify-end gap-8" role="list">
            {content.socials.map((s) => (
              <li key={s.label} className="header-link-item">
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
