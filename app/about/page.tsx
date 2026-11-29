import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  const content = getContent();
  const about = content.about;

  return (
    <main className="page-wrapper reveal-page" data-namespace="about" id="main">
      <section className="about-intro">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-text">
              <div className="about-intro-top-text">
                <h1 className="h1-sm">{about.heading}</h1>
                <p className="about-paragraph about-mission">{about.mission}</p>
              </div>
              <div className="about-paragraphs">
                {about.paragraphs.map((p, i) => (
                  <p key={i} className="about-paragraph">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className="about-intro-main-visual">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={about.portrait} alt="Portrait" className="w-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
