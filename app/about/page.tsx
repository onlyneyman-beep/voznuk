import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

function Words({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="word" style={{ ["--word-index" as string]: i }}>
              {w}
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </>
  );
}

export default function AboutPage() {
  const content = getContent();
  const about = content.about;

  return (
    <main className="page-wrapper reveal-page" data-namespace="about" id="main">
      <section className="section block-section--self-spaced">
        <div className="about-intro">
          <div className="container">
            <div className="about-intro-grid">
              <div className="about-intro-text">
                <h1 className="h1-sm">
                  <Words text={about.heading} />
                </h1>
                <p className="about-paragraph mt-8">
                  <Words text={about.mission} />
                </p>
                <div className="mt-10 space-y-5">
                  {about.paragraphs.map((p, i) => (
                    <p key={i} className="about-paragraph">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              <div className="about-top-b-visual">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={about.portrait} alt="Portrait" className="w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
