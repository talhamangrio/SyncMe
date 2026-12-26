"use client";

import { useEffect, useRef, useState } from "react";
import { Link2, MailSearch, CalendarCheck } from "lucide-react";

const steps = [
  {
    icon: Link2,
    title: "Connect your accounts",
    text: "Sign in with Google for read-only access and paste your Moodle calendar link.",
  },
  {
    icon: MailSearch,
    title: "Check for updates",
    text: "SyncMe checks the last 30 days of email and refreshes every 30 seconds while your dashboard is open.",
  },
  {
    icon: CalendarCheck,
    title: "Plan your day",
    text: "Review deadlines by day, spot clashes and check off finished tasks.",
  },
];

export function HowItWorks() {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = section.current!;
    const content = panel.current!;
    function sync() {
      const bounds = track.getBoundingClientRect();
      const distance = bounds.height - content.offsetHeight;
      if (distance <= 0) return;
      const progress = Math.min(1, Math.max(0, -bounds.top / distance));
      setActive(
        Math.min(steps.length - 1, Math.floor(progress * steps.length)),
      );
    }
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    observer.observe(content);
    window.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, []);

  function jump(index: number) {
    const bounds = section.current!.getBoundingClientRect();
    const distance = bounds.height - panel.current!.offsetHeight;
    if (distance <= 0) {
      setActive(index);
      return;
    }
    const target =
      window.scrollY + bounds.top + (distance * (index + 0.5)) / steps.length;
    window.scrollTo({
      top: target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section ref={section} id="how-it-works" aria-label="How it works">
      <div className="steps-stage" ref={panel}>
        <div className="steps-inner">
          <h2 className="heading-2">How SyncMe works</h2>
          <ol className="steps">
            {steps.map(({ title, text, icon: Icon }, i) => (
              <li key={title}>
                <button
                  type="button"
                  className="step"
                  aria-current={active === i ? "step" : undefined}
                  onClick={() => jump(i)}
                >
                  <span className="step-icon">
                    <Icon size={25} aria-hidden="true" />
                  </span>
                  <span className="step-number">0{i + 1}</span>
                  <strong>{title}</strong>
                  <span className="step-description">{text}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="steps-track" aria-hidden="true">
            <i style={{ transform: `translateX(${active * 100}%)` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
