import type { Metadata } from "next";
import Image from "next/image";
import { INDOX_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "https://rocketeerio.com" },
};

const INDOX_POINTS = [
  "Quotations in minutes",
  "Accurate totals, VAT and down payment",
  "Your own price list, logo and templates",
  "Send by link, no login for your client",
];

const STEPS = [
  { title: "1. Choose a product", text: "Pick the software your business needs." },
  { title: "2. Sign up for free", text: "Every product starts with a free trial." },
  { title: "3. Start working", text: "Use it on your phone or computer. No installation." },
];

const BUTTON =
  "inline-flex min-h-12 items-center justify-center rounded-[10px] bg-brand-500 px-[22px] py-[13px] text-base font-semibold text-white hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/40";

export default function HomePage() {
  return (
    <>
      <div className="border-b border-ink-100 bg-ink-50 py-14 text-center md:pb-[68px] md:pt-[84px]">
        <div className="mx-auto max-w-5xl px-5">
          <h1 className="mb-3.5 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-ink-900 md:text-5xl">
            Business Software for Philippine Companies
          </h1>
          <p className="mx-auto mb-[26px] max-w-[560px] text-[17px] text-ink-600">
            Rocketeerio makes software for small and medium businesses. Choose the product
            you need and start for free.
          </p>
          <a href="#products" className={BUTTON}>
            View products
          </a>
        </div>
      </div>

      <section id="products" className="py-12">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="mb-1.5 text-[26px] font-bold tracking-[-0.01em] text-ink-900">
            Our Products
          </h2>
          <p className="mb-[26px] text-ink-500">indox is our first product. More are on the way.</p>

          <div className="grid gap-[18px] md:max-w-[520px]">
            <div className="flex flex-col rounded-2xl border border-ink-100 bg-white p-[22px]">
              <div className="mb-3.5 flex items-center gap-3.5">
                <Image
                  src="/indox-icon.png"
                  alt="indox"
                  width={52}
                  height={52}
                  style={{ height: "auto" }}
                  className="block w-[52px] flex-none rounded-xl"
                />
                <div>
                  <h3 className="text-[21px] font-bold leading-tight text-ink-900">indox</h3>
                  <p className="text-sm text-ink-500">Quotation Software</p>
                </div>
              </div>
              <p className="mb-3.5 text-ink-600">
                Prepare and send quotations in less time. Your client opens the quotation by
                link and signs it online.
              </p>
              <ul className="mb-[18px] list-disc pl-[18px] text-ink-600">
                {INDOX_POINTS.map((point) => (
                  <li key={point} className="my-1">
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mb-1 text-[17px] font-bold text-ink-900">₱2,000 per month plus VAT</p>
              <p className="mb-[18px] text-sm text-ink-500">
                Free for 30 days. No credit card needed.
              </p>
              <a href={INDOX_URL} className={BUTTON}>
                Start free 30-day trial
              </a>
              <p className="mt-2 text-center text-[13px] text-ink-400">indox.rocketeerio.com</p>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="bg-ink-50 py-12">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="mb-1.5 text-[26px] font-bold tracking-[-0.01em] text-ink-900">
            How It Works
          </h2>
          <p className="mb-[26px] text-ink-500">
            Each product has its own page and its own account.
          </p>
          <div className="grid gap-3.5 md:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.title}
                className="rounded-[14px] border border-ink-100 bg-white p-[18px] text-ink-900"
              >
                <b className="mb-1 block">{step.title}</b>
                {step.text}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
