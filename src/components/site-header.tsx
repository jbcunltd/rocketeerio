import Link from "next/link";
import { Logo } from "./logo";

const NAV = [
  { label: "Products", href: "/#products", hideOnSmall: false },
  { label: "How it works", href: "/#how", hideOnSmall: true },
  { label: "Contact", href: "/#contact", hideOnSmall: false },
];

export function SiteHeader() {
  return (
    <header className="w-full border-b border-ink-100 bg-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
        <Logo className="min-h-11" />
        <nav className="flex items-center gap-1 sm:gap-4">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${
                item.hideOnSmall ? "hidden min-[481px]:inline-flex" : "inline-flex"
              } min-h-11 items-center px-2 text-[15px] text-ink-600 hover:text-ink-900`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
