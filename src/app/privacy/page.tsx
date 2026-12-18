import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information rocketeerio.com collects and how it is used.",
  alternates: { canonical: "https://rocketeerio.com/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" effective="December 18, 2026">
      <p>
        This policy covers the website rocketeerio.com. The site lists
        Rocketeerio&apos;s software products. It has no sign-up, no login and
        no forms.
      </p>

      <h2>1. What we collect</h2>
      <ul>
        <li>
          Server logs. Our hosting provider keeps standard logs of each visit,
          such as your IP address, browser type, the page you opened and the
          time.
        </li>
        <li>
          Visit counts. We use Google Analytics to count visits and see which
          pages are viewed. Google Analytics sets cookies and receives your IP
          address and browser details. See our{" "}
          <a href="/cookies">Cookie Policy</a>.
        </li>
        <li>
          Email. If you email{" "}
          <a href="mailto:hello@rocketeerio.com">hello@rocketeerio.com</a>, we
          keep your email address and your message so we can reply.
        </li>
      </ul>

      <h2>2. How we use it</h2>
      <p>
        We use this information to run and protect the site, to count visits
        and to answer your emails. We do not sell personal data.
      </p>

      <h2>3. Our products</h2>
      <p>
        Each Rocketeerio product has its own privacy policy. When you sign up
        for a product, that product&apos;s policy applies. The indox privacy
        policy is at{" "}
        <a href="https://indox.rocketeerio.com/privacy">
          https://indox.rocketeerio.com/privacy
        </a>
        .
      </p>

      <h2>4. Your rights</h2>
      <p>
        You can ask us to show, correct or delete personal data we hold about
        you by emailing{" "}
        <a href="mailto:hello@rocketeerio.com">hello@rocketeerio.com</a>.
        Philippine residents may also contact the National Privacy Commission.
      </p>

      <h2>5. Changes</h2>
      <p>
        If we change this policy, we will post the new version on this page
        with a new date.
      </p>

      <h2>6. Contact</h2>
      <p>
        Questions about this policy? Email{" "}
        <a href="mailto:hello@rocketeerio.com">hello@rocketeerio.com</a>.
      </p>
    </LegalLayout>
  );
}
