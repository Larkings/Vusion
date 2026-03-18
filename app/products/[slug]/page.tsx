import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllProducts,
  getProductBySlug,
  getIEMProducts,
} from "@/data/products";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ProductCard from "@/components/ui/ProductCard";

// ─── Static generation ─────────────────────────────────────────────────────

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

// ─── Metadata ──────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.title}${product.subtitle ? ` ${product.subtitle}` : ""}`,
    description: product.shortDescription,
  };
}

// ─── Image placeholder ─────────────────────────────────────────────────────

function ProductImagePlaceholder({
  title,
  isFlagship,
  index = 0,
}: {
  title: string;
  isFlagship?: boolean;
  index?: number;
}) {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-vusion-gray-900">
      <div
        className="absolute inset-0"
        style={{
          background: isFlagship
            ? `radial-gradient(ellipse at ${index % 2 === 0 ? "40% 40%" : "60% 60%"}, rgba(204,0,0,0.1) 0%, transparent 65%)`
            : `radial-gradient(ellipse at center, rgba(50,50,50,0.8) 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />
      <span className="relative font-monument text-xs uppercase tracking-[0.25em] text-white/15">
        {title}
      </span>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = getIEMProducts()
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <div className="bg-vusion-black min-h-screen">
      {/* ── Breadcrumb ──────────────────────────────────────────────────── */}
      <div className="container-vusion pt-6">
        <nav className="flex items-center gap-2 font-machina text-xs text-white/30 uppercase tracking-widest">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-white transition-colors">Collection</Link>
          <span>/</span>
          <span className="text-white/60">{product.title}</span>
        </nav>
      </div>

      {/* ── Product detail ──────────────────────────────────────────────── */}
      <div className="container-vusion pt-10 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* ── Left: Images ─────────────────────────────────────────── */}
          <div className="space-y-3 lg:sticky lg:top-24">
            {/* Main image */}
            <div className="aspect-square rounded-[20px] overflow-hidden">
              <ProductImagePlaceholder
                title={product.title}
                isFlagship={product.isFlagship}
              />
            </div>
            {/* Thumbnail row */}
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`aspect-square cursor-pointer border rounded-[20px] overflow-hidden transition-colors ${
                    i === 1 ? "border-vusion-red/50" : "border-white/8 hover:border-white/20"
                  }`}
                >
                  <ProductImagePlaceholder
                    title={`${i}`}
                    isFlagship={product.isFlagship}
                    index={i}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Info ──────────────────────────────────────────── */}
          <div>
            {/* Type + badge */}
            <div className="flex items-center gap-3 mb-4">
              <p className="label-overline">{product.type}</p>
              {product.badge && (
                <Badge variant={product.isFlagship ? "red" : "dark"}>
                  {product.badge}
                </Badge>
              )}
            </div>

            {/* Title */}
            <h1 className="font-monument text-5xl sm:text-6xl uppercase text-white leading-[0.88]">
              {product.title}
              {product.subtitle && (
                <span className="block text-2xl text-white/35 mt-1.5 tracking-[0.04em]">
                  {product.subtitle}
                </span>
              )}
            </h1>

            {/* Tagline */}
            <p className="font-machina text-white/50 text-sm italic mt-3">
              {product.tagline}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-6 pb-6 border-b border-white/8">
              <span className="font-monument text-4xl text-white">
                {product.priceDisplay}
              </span>
              {product.priceRange && (
                <span className="font-machina text-sm text-white/40">
                  {product.priceRange}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="font-machina text-white/65 text-sm leading-relaxed mt-6">
              {product.description}
            </p>

            {/* Features */}
            <div className="mt-8">
              <p className="font-monument text-xs uppercase tracking-[0.2em] text-white/40 mb-4">
                Key Features
              </p>
              <ul className="space-y-2.5">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span
                      className="mt-2 w-1 h-1 rounded-full bg-vusion-red shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-machina text-sm text-white/70">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-10">
              <Button size="lg" fullWidth>
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" fullWidth>
                Buy Now
              </Button>
            </div>

            <p className="font-machina text-xs text-white/25 text-center mt-3">
              Free shipping on orders over €150 · 30-day returns
            </p>

            {/* Specs table */}
            <div className="mt-12">
              <p className="font-monument text-xs uppercase tracking-[0.2em] text-white/40 mb-4">
                Technical Specifications
              </p>
              <div className="divide-y divide-white/5 border-t border-b border-white/5">
                {product.specs.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex justify-between items-center py-3"
                  >
                    <span className="font-machina text-xs text-white/40 uppercase tracking-wider">
                      {label}
                    </span>
                    <span className="font-machina text-sm text-white/80">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Related products ──────────────────────────────────────────────── */}
      {related.length > 0 && (
        <div className="border-t border-white/8 py-24" style={{ backgroundColor: "#111111" }}>
          <div className="container-vusion">
            <p className="label-overline mb-3">You May Also Like</p>
            <h2 className="font-monument text-3xl uppercase text-white mb-10">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} variant="compact" />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
