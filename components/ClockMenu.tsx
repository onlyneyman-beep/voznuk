"use client";

import { useState } from "react";
import type { IntroItem } from "@/lib/types";

// Exact slot positions from the reference layout (upper arc of the dial).
const SLOTS_5 = [
  { left: 12.14, top: 79.47, opacity: 0.4 },
  { left: 23.13, top: 47.23, opacity: 0.4 },
  { left: 50.0, top: 32.0, opacity: 0.4 },
  { left: 76.87, top: 47.23, opacity: 1 },
  { left: 87.86, top: 79.47, opacity: 0.4 },
];

const CENTER_X = 50;
const CENTER_Y = 84;
const RADIUS_X = 38;
const RADIUS_Y = 52;
const ARC_START = 190;
const ARC_SPAN = 160;

function polar(i: number, total: number) {
  if (total === 5) return SLOTS_5[i];
  const step = total > 1 ? ARC_SPAN / (total - 1) : 0;
  const angle = ((ARC_START + i * step) * Math.PI) / 180;
  return {
    left: CENTER_X + RADIUS_X * Math.cos(angle),
    top: CENTER_Y + RADIUS_Y * Math.sin(angle),
    opacity: i === Math.floor(total / 2) ? 1 : 0.4,
  };
}

function handAngle(i: number, total: number) {
  const step = total > 1 ? ARC_SPAN / (total - 1) : 0;
  return ARC_START + i * step - 270;
}

export default function ClockMenu({ items }: { items: IntroItem[] }) {
  const [active, setActive] = useState(() => Math.min(3, items.length - 1));
  const total = items.length;
  if (total === 0) return null;

  return (
    <section className="clock-menu clock-menu--ready" aria-label="Categories">
      <div className="clock-menu__viewport">
        <ul className="clock-menu__dial" role="list">
          {items.map((item, i) => {
            const pos = polar(i, total);
            const isActive = i === active;
            return (
              <li
                key={item.label}
                className={`clock-menu__item${isActive ? " is-active" : ""}`}
                style={
                  {
                    "--slot-left": `${pos.left}%`,
                    "--slot-top": `${pos.top}%`,
                    "--slot-opacity": isActive ? 1 : pos.opacity,
                  } as React.CSSProperties
                }
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <a
                  href={item.href}
                  className="clock-menu__primary-link"
                  aria-label={item.label}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="clock-menu__clock" aria-hidden="true">
          <div
            className="clock-menu__hand clock-menu__hand--minute"
            style={{
              transform: `translateY(-50%) rotate(${handAngle(active, total)}deg)`,
            }}
          />
          <div
            className="clock-menu__hand clock-menu__hand--hour"
            style={{
              transform: `translateY(-50%) rotate(${handAngle(active, total) - 18}deg)`,
            }}
          />
          <div className="clock-menu__pin" />
        </div>
      </div>
    </section>
  );
}
