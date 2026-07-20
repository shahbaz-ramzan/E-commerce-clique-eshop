import Link from "next/link";
import { Mail, MessageCircle, Globe, Share2 } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Reveal } from "@/components/motion/reveal";
import { LogoMark } from "@/components/layout/logo";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Amazon Account Management", href: "/services" },
      { label: "Walmart Seller Management", href: "/services" },
      { label: "TikTok Shop Management", href: "/services" },
      { label: "eBay Account Management", href: "/services" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about-us" },
      { label: "Services", href: "/services" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Useful Links",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms & Conditions", href: "#" },
    ],
  },
];

const socials = [
  { icon: Mail, href: "#" },
  { icon: MessageCircle, href: "#" },
  { icon: Share2, href: "#" },
  { icon: Globe, href: "#" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
      <div className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
                <LogoMark />
                {SITE.name}
              </Link>
              <p className="mt-4 max-w-xs text-sm text-[var(--color-fg-muted)]">
                Professional E-Commerce Account Management Services.
              </p>
              <div className="mt-6 flex gap-3">
                {socials.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-fg-muted)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)] hover:text-[var(--color-fg)] hover:shadow-[0_0_20px_-6px_var(--color-primary)]"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-[var(--color-fg)]">{col.title}</h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="underline-anim text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] pt-8 sm:flex-row">
          <p className="text-xs text-[var(--color-fg-subtle)]">
            © {new Date().getFullYear().toString()} {SITE.name}. All rights reserved.
          </p>
          <p className="text-xs text-[var(--color-fg-subtle)]">Designed &amp; built with care.</p>
        </div>
      </div>
    </footer>
  );
}
