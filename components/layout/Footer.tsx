import Link from "next/link";

// ─── Data ──────────────────────────────────────────────────────────────────

const FOOTER_LINKS = {
  Products: [
    { label: "Vusion Thrive", href: "/products/vusion-thrive" },
    { label: "Vusion LIVE", href: "/products/vusion-live-passive-ambience" },
    { label: "Vusion 4 Driver ADEL", href: "/products/vusion-4-driver-adel" },
    { label: "HELYES", href: "/products/helyes-active-ambient-mic-iem" },
    { label: "Earasers", href: "/collections/earasers" },
  ],
  Collections: [
    { label: "IEM Collection", href: "/collections/iem-collection" },
    { label: "Hearing Protection", href: "/collections/hearing-protection" },
  ],
  Company: [
    { label: "About", href: "/pages/about" },
    { label: "Contact", href: "/pages/contact" },
  ],
} as const;

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com/vusionaudio",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com/vusionaudio",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
] as const;

// ─── Component ─────────────────────────────────────────────────────────────

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-vusion-gray-900 mt-24">
      <div className="container-vusion py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-0.5 mb-4">
              <span className="font-monument text-xl uppercase tracking-[0.15em] text-white">Vusion</span>
              <span className="font-monument text-xl uppercase tracking-[0.15em] text-vusion-red">Audio</span>
            </Link>

            <p className="font-monument text-xs uppercase tracking-[0.15em] text-white/40 mb-4">
              Born for Passion. Built for Protection.
            </p>

            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Premium in-ear monitors and hearing protection engineered for DJs,
              musicians, and audio professionals.
            </p>

            {/* Social links */}
            <div className="flex gap-4 mt-6">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white/40 hover:text-white transition-colors duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <p className="font-monument text-xs uppercase tracking-[0.15em] text-white/40 mb-4">
                {title}
              </p>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {currentYear} Vusion Audio. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/pages/privacy" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/pages/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
