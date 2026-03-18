import type { Metadata } from "next";
import { getCollectionByHandle } from "@/lib/shopify";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "IEM Collection",
  description:
    "Vusion Audio's full range of in-ear monitors. From the entry-level Thrive to the flagship HELYES.",
};

export default async function IEMCollectionPage() {
  // Fetch from Shopify — falls back gracefully if env var is not yet set
  const collection = await getCollectionByHandle("iem-collection").catch(() => null);

  const products =
    collection?.products.edges.map((e) => e.node) ?? FALLBACK_PRODUCTS;

  return (
    <div className="container-vusion py-16">
      {/* Page header */}
      <div className="mb-16 pt-8">
        <p className="font-monument text-xs uppercase tracking-[0.25em] text-vusion-red mb-3">
          Collection
        </p>
        <h1 className="font-monument text-5xl lg:text-6xl uppercase text-white mb-6">
          IEM Collection
        </h1>
        <p className="font-machina text-white/60 text-base max-w-xl">
          In-ear monitors engineered for stage performance. Precision-tuned for
          DJs and musicians who refuse to compromise on sound quality.
        </p>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => {
          const price =
            "priceRange" in product
              ? formatPrice(
                  product.priceRange.minVariantPrice.amount,
                  product.priceRange.minVariantPrice.currencyCode
                )
              : (product as FallbackProduct).price;

          const imageUrl =
            "featuredImage" in product && product.featuredImage?.url
              ? product.featuredImage.url
              : null;

          return (
            <article
              key={product.handle}
              className="group bg-vusion-gray-900 border border-white/5 hover:border-vusion-red/20 transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-square bg-vusion-gray-800 overflow-hidden">
                {imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageUrl}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-monument text-xs uppercase tracking-widest text-white/15">
                      {product.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-6">
                <h2 className="font-monument text-lg uppercase text-white mb-1">
                  {product.title}
                </h2>
                <p className="font-machina text-vusion-gray-400 text-sm mb-6">
                  {price}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={undefined}
                  // In next phase: navigate to /products/[handle]
                >
                  View Details
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

// ─── Fallback data (used when Shopify is not yet connected) ────────────────

type FallbackProduct = {
  handle: string;
  title: string;
  price: string;
  featuredImage: null;
};

const FALLBACK_PRODUCTS: FallbackProduct[] = [
  { handle: "vusion-thrive", title: "Vusion Thrive", price: "€199", featuredImage: null },
  { handle: "vusion-live-passive-ambience", title: "Vusion LIVE Passive Ambience", price: "€299", featuredImage: null },
  { handle: "vusion-4-driver-adel", title: "Vusion 4 Driver ADEL", price: "€599", featuredImage: null },
  { handle: "helyes-active-ambient-mic-iem", title: "HELYES Active Ambient Mic IEM", price: "€1.999", featuredImage: null },
];
