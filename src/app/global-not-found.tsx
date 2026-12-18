import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { buttonClasses } from "@/components/ui/Button";
import { site } from "@/content/site";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Page not found | EazyWed",
  description: "The page you were looking for could not be found.",
};

/** Used for every unmatched URL (the app has separate site and admin root layouts). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body>
        <main className="container-page flex min-h-dvh flex-col py-8">
          <Link href="/" className="w-fit">
            <Wordmark />
          </Link>
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div
              aria-hidden
              className="relative flex size-56 items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full border border-taupe/40" />
              <span className="absolute inset-8 rounded-full border border-dashed border-graphite/30" />
              <span className="absolute left-[18%] top-[30%] size-24 rounded-full border-2 border-taupe/70" />
              <span className="absolute right-[18%] top-[30%] size-24 rounded-full border-2 border-graphite/50" />
            </div>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-graphite">
              Page not found
            </p>
            <h1 className="text-h1 mt-4 max-w-[16ch] text-ink">
              Not every path leads to <em className="accent">the one</em>.
            </h1>
            <p className="mt-5 max-w-md text-ink-soft">
              The page you were looking for has moved or never existed.
            </p>
            <Link href="/" className={buttonClasses("primary", "lg", "mt-10")}>
              <ArrowLeft className="size-4" /> Back to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
