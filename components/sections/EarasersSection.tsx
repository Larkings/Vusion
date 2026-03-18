import Link from "next/link";
import { getEarasersProducts } from "@/data/products";
import Button from "@/components/ui/Button";

// Earasers section — visually separated (#141414) with a slightly lighter tone
// to signal this is a different product category (hearing protection vs IEM)

export default function EarasersSection() {
  const products = getEarasersProducts();
  const product = products[0];

  return (
    <section
      className="border-y border-white/8 py-24 lg:py-32"
      style={{ backgroundColor: "#141414" }}
    >
      <div className="container-vusion">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* ── Text ────────────────────────────────────────────────────── */}
          <div>
            {/* Label */}
            <div className="inline-flex items-center gap-2 border border-white/12 rounded-full px-3 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" aria-hidden="true" />
              <span className="font-monument text-[0.6rem] uppercase tracking-[0.25em] text-white/50">
                Hearing Protection
              </span>
            </div>

            <h2 className="font-monument text-4xl sm:text-5xl uppercase text-white leading-tight mb-6">
              Protect What
              <br />
              You Can't Replace
            </h2>

            <p className="font-machina text-white/55 text-base leading-relaxed mb-8 max-w-md">
              Your hearing is the most valuable instrument you own. Earasers offer
              high-fidelity flat attenuation — music stays natural, damage stays out.
              Endorsed by audiologists worldwide.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {BENEFITS.map(({ label, value }) => (
                <div key={label} className="border border-white/8 rounded-[20px] p-4">
                  <p className="font-monument text-lg text-white">{value}</p>
                  <p className="font-machina text-xs text-white/40 mt-1 uppercase tracking-widest">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button size="md" variant="outline">
                <Link href={`/products/${product?.slug ?? "earasers-musicians-plugs"}`}>
                  Shop Earasers
                </Link>
              </Button>
              <span className="font-monument text-xl text-white/60">
                {product?.priceRange ?? "€49 – €79"}
              </span>
            </div>
          </div>

          {/* ── Visual ──────────────────────────────────────────────────── */}
          <div className="space-y-3">
            {/* Main product visual */}
            <div className="aspect-[4/3] bg-vusion-gray-900 border border-white/8 rounded-[20px] flex flex-col items-center justify-center relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
                aria-hidden="true"
              />
              <p className="font-monument text-xs uppercase tracking-[0.25em] text-white/20 relative">
                Earasers
              </p>
              <p className="font-machina text-[0.6rem] text-white/10 tracking-widest mt-1 relative">
                Product Image
              </p>
            </div>

            {/* Feature tags */}
            <div className="grid grid-cols-3 gap-3">
              {["Hi-Fi Filter", "Reusable", "−19dB Flat"].map((tag) => (
                <div
                  key={tag}
                  className="border border-white/8 rounded-[20px] py-3 px-2 text-center"
                  style={{ backgroundColor: "#1a1a1a" }}
                >
                  <span className="font-monument text-[0.6rem] uppercase tracking-[0.15em] text-white/50">
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const BENEFITS = [
  { value: "−19dB", label: "Flat attenuation" },
  { value: "Hi-Fi", label: "Sound quality" },
  { value: "2yr", label: "Lifespan" },
  { value: "4 sizes", label: "Available" },
] as const;
