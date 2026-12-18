import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using the rocketeerio.com website.",
  alternates: { canonical: "https://rocketeerio.com/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Use" effective="December 18, 2026">
      <p>
        These terms cover your use of the website rocketeerio.com. The site
        lists Rocketeerio&apos;s software products and links to them. By using
        the site, you agree to these terms.
      </p>

      <h2>1. Our products</h2>
      <p>
        Each product is provided under its own terms, which you accept when you
        sign up for that product. The indox terms are at{" "}
        <a href="https://indox.rocketeerio.com/terms">
          https://indox.rocketeerio.com/terms
        </a>
        . Prices and trial details on this site are a summary. If they differ
        from the product&apos;s own page or terms, the product&apos;s own page
        and terms apply.
      </p>

      <h2>2. Using the site</h2>
      <p>
        Do not use the site for anything unlawful, and do not try to disrupt
        it or gain access to parts of it that are not public.
      </p>

      <h2>3. Ownership</h2>
      <p>
        The content of this site and the Rocketeerio name and logo belong to
        Rocketeerio.
      </p>

      <h2>4. No warranty</h2>
      <p>
        The site is provided as it is. We try to keep the information correct,
        but it may change without notice.
      </p>

      <h2>5. Governing law</h2>
      <p>
        These terms are governed by the laws of the Republic of the
        Philippines. Any dispute will be resolved in the courts of Cebu City,
        Philippines.
      </p>

      <h2>6. Changes</h2>
      <p>
        If we change these terms, we will post the new version on this page
        with a new date.
      </p>

      <h2>7. Contact</h2>
      <p>
        Questions about these terms? Email{" "}
        <a href="mailto:hello@rocketeerio.com">hello@rocketeerio.com</a>.
      </p>
    </LegalLayout>
  );
}
