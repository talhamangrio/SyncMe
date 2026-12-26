"use client";

import { useRef, useState } from "react";

// A closed route in the SVG's own units. The turn at the far left is
// where the plane comes out from behind the headline.
function flightFrames(
  width: number,
  height: number,
  startX: number,
  startY: number,
) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const x = (fraction: number) => fraction * width - startX;
  const y = (fraction: number) => fraction * height - startY;
  path.setAttribute(
    "d",
    [
      "M0 0",
      `C${x(0.99)} ${y(0.21)} ${x(0.98)} ${y(-0.08)} ${x(0.72)} ${y(0.12)}`,
      `S${x(0.04)} ${y(0.12)} ${x(0.052)} ${y(0.29)}`,
      `C${x(0.045)} ${y(0.69)} ${x(0.53)} ${y(0.1)} ${x(0.85)} ${y(0.37)}`,
      `C${x(1)} ${y(0.55)} ${x(0.71)} ${y(1.05)} ${x(0.6)} ${y(0.91)}`,
      `C${x(0.53)} ${y(0.81)} -60 49 0 0`,
    ].join(" "),
  );
  const length = path.getTotalLength();
  let angle = 0;
  let front = false;
  const frames: Keyframe[] = [];
  const layers: Keyframe[] = [];
  for (let i = 0; i <= 150; i++) {
    const t = i / 150;
    const distance = t * length;
    const point = path.getPointAtLength(distance);
    const next = path.getPointAtLength(Math.min(distance + 2, length));
    const direction =
      i === 150
        ? 0
        : (Math.atan2(next.y - point.y, next.x - point.x) * 180) / Math.PI + 40;
    angle += ((((direction - angle) % 360) + 540) % 360) - 180;
    if (point.x + startX < 0.11 * width && next.x > point.x) front = true;
    const scale = 1 - 0.4 * Math.sin(2 * Math.PI * t) + 0.12 * Math.sin(Math.PI * t);
    frames.push({
      transform: `translate(${point.x}px,${point.y}px) rotate(${angle}deg) scale(${scale})`,
    });
    layers.push({ zIndex: front ? 3 : 1 });
  }
  return { frames, layers };
}

export function PaperPlane() {
  const plane = useRef<SVGGElement>(null);
  const [flying, setFlying] = useState(false);
  async function fly(button: HTMLButtonElement) {
    const group = plane.current;
    const head = button.closest("h1");
    if (!group || !head || flying) return;
    const bounds = head.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    const unit = 206 / box.width;
    const { frames, layers } = flightFrames(
      bounds.width * unit,
      bounds.height * unit,
      (box.left - bounds.left) * unit + 163,
      (box.top - bounds.top) * unit + 37,
    );
    setFlying(true);
    const options = { duration: 2800, easing: "cubic-bezier(.36,.07,.29,1)" };
    // This trip only plays in response to an explicit press.
    const layer = button.animate(layers, options);
    const trip = group.animate(frames, options);
    try {
      await trip.finished;
    } catch {
      /* Navigation can cancel the flight. */
    } finally {
      layer.cancel();
      setFlying(false);
    }
  }
  return (
    <button
      type="button"
      className="flight"
      aria-label="Fly the paper plane"
      data-flying={flying}
      onClick={(event) => void fly(event.currentTarget)}
    >
      <svg
        viewBox="0 0 206 118"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          className="plane-trail"
          strokeDasharray="5 6"
          d="M3 96C87 150 126 43 72 65C38 79 92 131 150 53"
        />
        <g ref={plane} className="plane-route">
          <g className="paper">
            <path fill="#fffaf5" d="M125 34L201 5L175 69L154 49Z" />
            <path fill="#baa2ea" d="M154 49L201 5L162 57L151 68Z" />
            <path d="M151 68L167 61" />
          </g>
        </g>
      </svg>
      <span>Fly me</span>
    </button>
  );
}
