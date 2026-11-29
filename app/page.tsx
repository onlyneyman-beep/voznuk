import HomeClient from "@/components/HomeClient";
import { getContent } from "@/lib/content";

export default function HomePage() {
  const content = getContent();
  return <HomeClient items={content.intro} />;
}
