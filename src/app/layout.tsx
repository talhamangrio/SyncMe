import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./planner.css";
import "./cards.css";
import "./appearance.css";
import { Appearance } from "@/components/appearance";
import { Toaster } from "sonner";

const sans = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--jakarta",
  weight: "200 800",
});
const display = localFont({
  src: "./fonts/instrument-serif-latin-400-italic.woff2",
  variable: "--instrument",
  style: "italic",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://syncme-rust.vercel.app"),
  title: "SyncMe — Your student life, in sync.",
  description:
    "SyncMe reads your Gmail and Moodle calendar, extracts every exam, quiz, appointment and deadline, and tells you exactly what to do next. Built for University of Debrecen students.",
  keywords: [
    "SyncMe",
    "University of Debrecen",
    "Neptun",
    "Moodle",
    "Gmail",
    "AI task extraction",
    "student deadlines",
  ],
  openGraph: {
    title: "SyncMe — Your student life, in sync.",
    description:
      "Every exam, quiz, clinic appointment and residence permit deadline from your Gmail and Moodle, extracted, sorted and conflict-checked.",
    type: "website",
    siteName: "SyncMe",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "SyncMe — Your student life, in sync.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SyncMe — Your student life, in sync.",
    description:
      "Every exam, quiz, clinic appointment and residence permit deadline from your Gmail and Moodle, extracted, sorted and conflict-checked.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sans.variable} ${display.variable} antialiased bg-background text-foreground`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Appearance>{children}</Appearance>
        {/* Calm system messages: white surface, slate ink, no exclamation marks. */}
        <Toaster
          position="bottom-right"
          closeButton
          toastOptions={{
            classNames: {
              toast:
                "!rounded-xl !border !border-border !bg-card !text-foreground !shadow-[0_8px_24px_-8px_rgba(15,23,42,0.12)]",
              title: "!text-sm !font-semibold !text-foreground",
              description: "!text-sm !text-muted-foreground",
              actionButton:
                "!rounded-lg !bg-[#6938c7] !text-white !font-semibold",
              cancelButton: "!rounded-lg !bg-muted !text-foreground",
              closeButton: "!bg-card !text-muted-foreground !border-border",
            },
          }}
        />
      </body>
    </html>
  );
}
