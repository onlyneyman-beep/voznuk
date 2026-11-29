"use client";

import { useEffect, useRef, useState } from "react";
import type { MediaItem } from "@/lib/types";
import SplitTitle from "./SplitTitle";

function isVideoSrc(src: string) {
  return src.endsWith(".mp4") || src.endsWith(".webm") || src.endsWith(".mov");
}

export default function WorkGallery({
  first,
  second,
  items,
  type,
}: {
  first: string;
  second: string;
  items: MediaItem[];
  type: "photo" | "video";
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(1);
  const total = items.length;

  useEffect(() => {
    const root = listRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll("[data-index]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.index || "0");
            setCurrent(idx + 1);
          }
        }
      },
      { threshold: 0.55 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [total]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <div className="photo-details">
        <SplitTitle first={first} second={second} />
        <div className="photo-details-indicator">
          <p>Scroll to view</p>
          <div className="number-counter__frame" aria-hidden="true">
            <span>{pad(current)}</span>
            <span>/</span>
            <span>{pad(total)}</span>
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {pad(current)} of {pad(total)}
          </p>
        </div>
      </div>
      <div className="photo-content">
        <div ref={listRef}>
          {items.map((item, i) => (
            <div className="photo-item" data-index={i} key={`${item.src}-${i}`}>
              {type === "video" || isVideoSrc(item.src) ? (
                <video
                  src={item.src}
                  poster={item.poster || undefined}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.src} alt={`${first} ${second}, image ${i + 1}`} loading="lazy" />
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}