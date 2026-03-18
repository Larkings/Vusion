import Link from "next/link";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden bg-vusion-black">
      {/* ── Animated background ──────────────────────────────────────────── */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Base grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Red radial glow — bottom left */}
        <div className="absolute -bottom-32 -left-32 w-[600px] h-[600px] bg-vusion-red/10 rounded-full blur-[120px]" />
        {/* Subtle top-right glow */}
        <div className="absolute -top-48 right-0 w-[500px] h-[500px] bg-vusion-red/5 rounded-full blur-[140px]" />
      </div>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="container-vusion relative z-10 pt-12 pb-24">
        {/* Overline */}
        <p className="label-overline mb-8">
          Born for Passion. Built for Protection.
        </p>

        {/* Headline */}
        <h1 className="font-monument uppercase text-white leading-[0.9] tracking-tight text-balance">
          <span className="block text-[clamp(3.5rem,10vw,8.5rem)]">
            Pure Sound.
          </span>
          <span className="block text-[clamp(3.5rem,10vw,8.5rem)] text-vusion-red">
            No Distraction.
          </span>
        </h1>

        {/* Sub */}
        <p className="font-machina text-white/55 text-base sm:text-lg mt-8 max-w-lg leading-relaxed">
          In-ear monitors and hearing protection engineered for DJs, musicians,
          and audio professionals who refuse to compromise.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mt-10">
          <Button size="lg" variant="primary">
            <Link href="/collections">Shop Collection</Link>
          </Button>
          <Button size="lg" variant="outline">
            <Link href="/products/helyes-active-ambient-mic-iem">
              Discover HELYES
            </Link>
          </Button>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-10 mt-16 pt-10 border-t border-white/8">
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <p className="font-monument text-3xl text-white">{value}</p>
              <p className="font-machina text-xs text-white/40 uppercase tracking-widest mt-1">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll hint ───────────────────────────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-40">
        <span className="font-monument text-[0.55rem] uppercase tracking-[0.3em] text-white">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}

const STATS = [
  { value: "5+", label: "Years Engineering" },
  { value: "4", label: "IEM Models" },
  { value: "−35dB", label: "Peak Isolation" },
  { value: "€1.999", label: "Flagship Price" },
] as const;
