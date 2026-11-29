import Link from "next/link";
import { getContent } from "@/lib/content";

export default function Header() {
  const content = getContent();
  const { brandLine1, brandLine2 } = content.site;

  return (
    <header className="header">
      <div className="container">
        <div className="header-grid">
          <div className="header-back">
            <Link href="/" className="back-btn">
              Back
            </Link>
          </div>
          <div className="header-mark">
            <Link href="/" aria-label="Home" className="header-mark-link">
              <span className="header-mark-1">{brandLine1}</span>{" "}
              <span className="header-mark-2">{brandLine2}</span>
            </Link>
          </div>
          <ul className="header-link-list" role="list">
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
