"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/appearance";
import { Logo } from "@/components/logo";

export function FloatingNav({ signedIn = false }: { signedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="mast">
      <Logo />
      <nav
        id="links"
        aria-label="Main"
        data-open={open}
        onClick={() => setOpen(false)}
      >
        {Object.entries({
          features: "Features",
          "how-it-works": "How it works",
          faq: "FAQ",
        }).map(([id, label]) => (
          <a key={id} href={"#" + id} aria-label={label} className="rolling">
            {Array.from(label, (char, i) => (
              <span
                key={i}
                aria-hidden="true"
                data-copy={char}
                style={{ transitionDelay: i * 17 + "ms" }}
              >
                {char}
              </span>
            ))}
          </a>
        ))}
      </nav>
      <ThemeToggle />
      <a className="login" href={signedIn ? "/dashboard" : "/api/auth/google"}>
        {signedIn ? "Dashboard" : "Sign in"} <ArrowUpRight size={17} />
      </a>
      <button
        aria-expanded={open}
        aria-controls="links"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
