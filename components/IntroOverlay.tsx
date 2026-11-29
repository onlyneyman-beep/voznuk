"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { IntroItem } from "@/lib/types";

const STEP_MS = 1100;

export default function IntroOverlay({ items }: { items: IntroItem[] }) {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.dataset.homeActive = "true";
    if (items.length === 0) {
      setDone(true);
      delete document.body.dataset.homeActive;
      return;
    }
    const iv = setInterval(() => {
      setActive((a) => {
        if (a + 1 >= items.length) {
          clearInterval(iv);
          setDone(true);
          delete document.body.dataset.homeActive;
          return a;
        }
        return a + 1;
      });
    }, STEP_MS);
    const to = setTimeout(() => {
      setDone(true);
      delete document.body.dataset.homeActive;
    }, items.length * STEP_MS + 600);
    return () => {
      clearInterval(iv);
      clearTimeout(to);
      delete document.body.dataset.homeActive;
    };
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <div
      className={`intro-overlay${done ? " is-done" : ""}`}
      onClick={() => {
        setDone(true);
        delete document.body.dataset.homeActive;
      }}
    >
      {items.map((item, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={item.label}
          src={item.image}
          alt=""
          aria-hidden="true"
          className={i === active && !done ? "is-active" : ""}
        />
      ))}
      {!done && (
        <div className="intro-label">
          <span>{items[active]?.label}</span>
        </div>
      )}
    </div>
  );
}