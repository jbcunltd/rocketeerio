import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-ink-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 pb-12 pt-8 text-sm text-ink-500 md:flex-row md:items-center md:justify-between">
        <p>&copy; 2026 Rocketeerio</p>
        <a
          href={`mailto:${SITE.email}`}
          className="inline-flex min-h-11 items-center hover:text-ink-900"
        >
          {SITE.email}
        </a>
        <div className="flex gap-4">
          <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-ink-900">
            Privacy
          </Link>
          <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-ink-900">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
