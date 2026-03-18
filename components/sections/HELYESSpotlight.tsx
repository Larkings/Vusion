import Link from "next/link";
import { getFlagshipProduct } from "@/data/products";
import Button from "@/components/ui/Button";

export default function HELYESSpotlight() {
  const product = getFlagshipProduct();
  if (!product) return null;

  return (
    <section className="relative bg-vusion-gray-900 border-y border-white/8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -right-48 top-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-vusion-red/6 rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="container-vusion relative z-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* ── Text column ─────────────────────────────────────────────── */}
          <div>
            {/* Overline */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-vusion-red" />
              <p className="label-overline">Flagship · €1.999</p>
            </div>

            {/* Title */}
            <h2 className="font-monument uppercase leading-[0.88] tracking-tight">
              <span className="block text-[clamp(4rem,8vw,7rem)] text-white">
                HELYES
              </span>
              <span className="block text-xl sm:text-2xl text-white/35 mt-2 tracking-[0.04em]">
                Active Ambient Mic IEM
              </span>
            </h2>

            {/* Description */}
            <p className="font-machina text-white/60 text-base leading-relaxed mt-8 max-w-md">
              {product.shortDescription}
            </p>

            {/* Feature highlights */}
            <ul className="mt-8 space-y-3">
              {product.features.slice(0, 4).map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-vusion-red shrink-0" aria-hidden="true" />
                  <span className="font-machina text-sm text-white/70">{feature}</span>
                </li>
              ))}
            </ul>

            {/* Price + CTA */}
            <div className="flex items-center gap-6 mt-10">
              <Button size="lg" variant="primary">
                <Link href={`/products/${product.slug}`}>
                  Experience HELYES
                </Link>
              </Button>
              <div>
                <p className="font-monument text-3xl text-white">{product.priceDisplay}</p>
                <p className="font-machina text-xs text-white/30 uppercase tracking-widest mt-0.5">
                  Excl. VAT
                </p>
              </div>
            </div>
          </div>

          {/* ── Visual column ────────────────────────────────────────────── */}
          <div className="relative order-first lg:order-last">
            <div className="aspect-square relative">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-vusion-red/10" />
              <div className="absolute inset-8 rounded-full border border-vusion-red/8" />

              {/* Product placeholder */}
              <div className="absolute inset-12 bg-gradient-to-br from-vusion-gray-800 to-vusion-black border border-white/8 rounded-[20px] flex flex-col items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(204,0,0,0.12)_0%,_transparent_70%)]" />
                <p className="font-monument text-xs uppercase tracking-[0.3em] text-white/20 relative">
                  HELYES
                </p>
                <p className="font-machina text-[0.6rem] text-white/10 tracking-widest mt-1 relative">
                  Product Image
                </p>
              </div>

              {/* Spec pill — top right */}
              <div className="absolute top-4 right-4 bg-vusion-black/80 border border-white/10 rounded-[20px] px-3 py-2 backdrop-blur-sm">
                <p className="font-monument text-[0.6rem] uppercase tracking-[0.2em] text-vusion-red">
                  5 Drivers
                </p>
              </div>

              {/* Spec pill — bottom left */}
              <div className="absolute bottom-4 left-4 bg-vusion-black/80 border border-white/10 rounded-[20px] px-3 py-2 backdrop-blur-sm">
                <p className="font-monument text-[0.6rem] uppercase tracking-[0.2em] text-vusion-red">
                  Active Mic
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
