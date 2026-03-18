import Link from "next/link";
import { getIEMProducts } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
import Button from "@/components/ui/Button";

export default function ProductHighlights() {
  const products = getIEMProducts();

  return (
    <section className="bg-vusion-black py-24 lg:py-32">
      <div className="container-vusion">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <p className="label-overline mb-3">The Collection</p>
            <h2 className="font-monument text-4xl sm:text-5xl uppercase text-white leading-tight">
              Engineered
              <br />
              for the Stage
            </h2>
          </div>
          <div className="shrink-0">
            <Button variant="outline" size="sm">
              <Link href="/collections">View All Products</Link>
            </Button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {products.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              className="border-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
