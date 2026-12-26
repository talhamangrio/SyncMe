import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="SyncMe home"
      className={cn(
        "group inline-flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        className,
      )}
    >
      <Image
        src="/logo.svg?v=flight"
        alt=""
        unoptimized
        width={30}
        height={30}
        className="brand-mark shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-105"
      />
      <span className="title-3 font-semibold tracking-tight text-ink">
        Sync<span className="text-brand">Me</span>
      </span>
    </Link>
  );
}
