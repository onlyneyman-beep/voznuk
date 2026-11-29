import HomeFeed from "@/components/HomeFeed";
import IntroOverlay from "@/components/IntroOverlay";
import { getContent } from "@/lib/content";

export default function HomePage() {
  const content = getContent();

  return (
    <main className="page-wrapper reveal-page" data-namespace="home" id="main">
      <IntroOverlay items={content.intro} />
      <HomeFeed works={content.works} />
    </main>
  );
}
