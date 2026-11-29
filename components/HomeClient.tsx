"use client";

import { useState } from "react";
import IntroOverlay from "@/components/IntroOverlay";
import ClockMenu from "@/components/ClockMenu";
import type { IntroItem } from "@/lib/types";

export default function HomeClient({ items }: { items: IntroItem[] }) {
  const [introDone, setIntroDone] = useState(false);

  return (
    <main className="page-wrapper reveal-page" data-namespace="home" id="main">
      {!introDone && <IntroOverlay items={items} onDone={() => setIntroDone(true)} />}
      <ClockMenu items={items} />
    </main>
  );
}
