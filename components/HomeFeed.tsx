"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { Work } from "@/lib/types";

export default function HomeFeed({ works }: { works: Work[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="visuals-wrapper">
      <div
        ref={scrollerRef}
        className="visuals w-full overflow-x-auto overflow-y-hidden"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="visuals-list w-max">
          {works.map((work) => (
            <div className="visuals-item" key={work.slug} role="listitem">
              <Link
                href={`/work/${work.slug}`}
                aria-label={`${work.topName} ${work.bottomName}`}
                className="block h-full w-full"
              >
                {work.type === "video" && work.videoSrc ? (
                  <video
                    src={work.videoSrc}
                    poster={work.cover}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={work.cover} alt={`${work.topName} ${work.bottomName}`} loading="lazy" />
                )}
                <span className="visual-name visual-name--top">{work.topName}</span>
                {work.bottomName ? (
                  <span className="visual-name visual-name--bottom">{work.bottomName}</span>
                ) : null}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}