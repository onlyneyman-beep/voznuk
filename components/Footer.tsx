import { getContent } from "@/lib/content";

export default function Footer() {
  const content = getContent();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-text">
            {content.site.footerLeft} <span>{year}</span>
          </div>
          <div className="footer-text">
            <a href={content.site.footerCreditUrl} target="_blank" rel="noreferrer">
              {content.site.footerCreditLabel}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
