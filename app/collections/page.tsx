import type { Metadata } from "next";
import { getAllProducts, type Product } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "Browse the full Vusion Audio lineup — IEM monitors for every level, plus hearing protection by Earasers.",
};

// ─── Filter tabs ───────────────────────────────────────────────────────────

const FILTERS = [
  { label: "All", value: "all" },
  { label: "IEM Monitors", value: "iem" },
  { label: "Hearing Protection", value: "earasers" },
] as const;

// ─── Page ──────────────────────────────────────────────────────────────────

export default function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const products = getAllProducts();

  return (
    <div className="bg-vusion-black min-h-screen">
      <div className="container-vusion pt-16 pb-32">
        {/* Header */}
        <div className="pt-10 pb-12 border-b border-white/8">
          <p className="label-overline mb-3">Vusion Audio</p>
          <h1 className="font-monument text-5xl sm:text-6xl lg:text-7xl uppercase text-white leading-[0.9]">
            The Full
            <br />
            Collection
          </h1>
        </div>

        {/* Filter bar (presentational) */}
        <div className="flex items-center gap-1 py-6 border-b border-white/8 overflow-x-auto">
          {FILTERS.map(({ label, value }) => (
            <button
              key={value}
              className={
                value === "all"
                  ? "font-monument text-xs uppercase tracking-[0.15em] px-4 py-2 bg-vusion-red text-white whitespace-nowrap rounded-[20px]"
                  : "font-monument text-xs uppercase tracking-[0.15em] px-4 py-2 border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors whitespace-nowrap rounded-[20px]"
              }
            >
              {label}
            </button>
          ))}

          {/* Sort — right side */}
          <div className="ml-auto shrink-0">
            <select className="bg-transparent border border-white/10 rounded-[20px] font-machina text-xs text-white/40 px-3 py-2 focus:outline-none">
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Count */}
        <p className="font-machina text-xs text-white/30 uppercase tracking-widest py-5">
          {products.length} products
        </p>

        {/* ── IEM section ─────────────────────────────────────────────── */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <p className="font-monument text-xs uppercase tracking-[0.2em] text-white/40">
              In-Ear Monitors
            </p>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {products
              .filter((p) => p.category === "iem")
              .map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  variant="compact"
                />
              ))}
          </div>
        </div>

        {/* ── Earasers section ─────────────────────────────────────────── */}
        <div
          className="border border-white/8 rounded-[20px] p-6 sm:p-8"
          style={{ backgroundColor: "#141414" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <p className="font-monument text-xs uppercase tracking-[0.2em] text-white/40">
              Hearing Protection
            </p>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products
              .filter((p) => p.category === "earasers")
              .map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  variant="compact"
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
