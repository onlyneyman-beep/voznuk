"use client";

import { useEffect, useState } from "react";
import type { IntroItem } from "@/lib/types";

const STEP_MS = 900;

export default function IntroOverlay({
  items,
  onDone,
}: {
  items: IntroItem[];
  onDone: () => void;
}) {
  const [active, setActive] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.dataset.homeActive = "true";
    document.body.dataset.homePhase = "loading";
    if (items.length === 0) {
      finish();
      return;
    }
    const iv = setInterval(() => {
      setActive((a) => {
        if (a + 1 >= items.length) {
          clearInterval(iv);
          finish();
          return a;
        }
        return a + 1;
      });
    }, STEP_MS);
    return () => {
      clearInterval(iv);
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  function finish() {
    setDone(true);
    document.body.dataset.homePhase = "done";
    setTimeout(() => {
      cleanup();
      onDone();
    }, 700);
  }

  function cleanup() {
    delete document.body.dataset.homeActive;
  }

  function skip() {
    if (!done) finish();
  }

  if (items.length === 0) return null;

  return (
    <div
      className={`intro-overlay${done ? " is-done" : ""}`}
      onClick={skip}
      aria-hidden="true"
    >
      {items.map((item, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={item.label}
          src={item.image}
          alt=""
          className={`intro-image${i === active && !done ? " is-active" : ""}`}
        />
      ))}
      {!done && (
        <div className="intro-label" key={active}>
          <span>{items[active]?.label}</span>
        </div>
      )}
    </div>
  );
}
