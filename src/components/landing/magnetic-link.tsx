"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { ReactNode } from "react";

export function MagneticLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 300, damping: 17 });
  const y = useSpring(0, { stiffness: 300, damping: 17 });
  function reset() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.a
      href={href}
      className={className}
      style={{ x, y }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const strength = reduced ? 0.5 : 1;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.065 * strength);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.16 * strength);
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
      whileTap={reduced ? undefined : { scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
}
