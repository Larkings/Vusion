"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Collection", href: "/collections" },
  { label: "HELYES", href: "/products/helyes-active-ambient-mic-iem" },
  { label: "About", href: "/pages/about" },
] as const;

function Logo() {
  return (
    <Link href="/" className="group flex items-baseline gap-0" aria-label="Vusion Audio home">
      <span className="font-monument text-xl tracking-[0.08em] uppercase text-white transition-opacity group-hover:opacity-80">
        VUSION
      </span>
      <span className="font-monument text-xl tracking-[0.08em] uppercase text-vusion-red transition-opacity group-hover:opacity-80">
        AUDIO
      </span>
    </Link>
  );
}

function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 z-50 w-72 bg-vusion-gray-900 border-l border-white/10 flex flex-col transition-transform duration-300 ease-out md:hidden rounded-l-[20px]",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between px-6 border-b border-white/10">
          <Logo />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-1 text-white/50 hover:text-white transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col px-6 pt-8 gap-2">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn(
                "font-monument text-2xl tracking-[0.08em] uppercase py-3 border-b border-white/5 transition-colors",
                pathname === href ? "text-vusion-red" : "text-white/80 hover:text-white"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="px-6 mt-auto pb-10">
          <Button size="md" fullWidth>
            Shop Now
          </Button>
        </div>
      </div>
    </>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-white/10 bg-vusion-black/85 backdrop-blur-md">
        <div className="container-vusion h-full flex items-center justify-between">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10" aria-label="Main">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "font-machina text-xs uppercase tracking-[0.15em] transition-colors duration-200",
                  pathname === href
                    ? "text-white"
                    : "text-white/50 hover:text-white"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button size="sm">Shop Now</Button>
          </div>

          {/* Mobile trigger */}
          <button
            className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Height spacer */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
}
