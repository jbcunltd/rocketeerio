import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "The cookies used on rocketeerio.com.",
  alternates: { canonical: "https://rocketeerio.com/cookies" },
  robots: { index: true, follow: true },
};

export default function CookiesPage() {
  return (
    <LegalLayout title="Cookie Policy" effective="December 18, 2026">
      <p>
        This policy covers the website rocketeerio.com. Read it together with
        our <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>1. Cookies on this site</h2>
      <p>
        This site has no login, no forms and no advertising cookies. The only
        cookies it sets come from Google Analytics, which we use to count
        visits and see which pages are viewed.
      </p>

      <h2>2. How to control cookies</h2>
      <p>
        You can block or delete cookies in your browser settings. The site
        still works without them.
      </p>

      <h2>3. Our products</h2>
      <p>
        Each Rocketeerio product sets its own cookies, which are explained in
        that product&apos;s privacy policy. The indox privacy policy is at{" "}
        <a href="https://indox.rocketeerio.com/privacy">
          https://indox.rocketeerio.com/privacy
        </a>
        .
      </p>

      <h2>4. Contact</h2>
      <p>
        Questions about cookies? Email{" "}
        <a href="mailto:hello@rocketeerio.com">hello@rocketeerio.com</a>.
      </p>
    </LegalLayout>
  );
}
