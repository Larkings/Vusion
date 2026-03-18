import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";
import Badge from "./Badge";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact";
  className?: string;
}

// ─── Placeholder image ─────────────────────────────────────────────────────

function ImagePlaceholder({ title, isFlagship }: { title: string; isFlagship?: boolean }) {
  return (
    <div
      className={cn(
        "w-full h-full flex flex-col items-center justify-center relative overflow-hidden",
        isFlagship
          ? "bg-gradient-to-br from-vusion-gray-800 via-vusion-gray-900 to-vusion-black"
          : "bg-gradient-to-br from-vusion-gray-800 to-vusion-gray-900"
      )}
    >
      {/* Subtle radial glow */}
      <div
        className={cn(
          "absolute inset-0 opacity-20",
          isFlagship
            ? "bg-[radial-gradient(ellipse_at_center,_#cc0000_0%,_transparent_70%)]"
            : "bg-[radial-gradient(ellipse_at_center,_#333_0%,_transparent_60%)]"
        )}
        aria-hidden="true"
      />
      {/* Grid lines decoration */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />
      <span className="relative font-monument text-xs uppercase tracking-[0.25em] text-white/20 text-center px-4">
        {title}
      </span>
    </div>
  );
}

// ─── Card ──────────────────────────────────────────────────────────────────

export default function ProductCard({ product, variant = "default", className }: ProductCardProps) {
  const { slug, title, subtitle, type, priceDisplay, badge, shortDescription, isFlagship } = product;

  return (
    <Link
      href={`/products/${slug}`}
      className={cn(
        "group block bg-vusion-gray-900 border border-white/5 transition-all duration-300 rounded-[20px] overflow-hidden",
        "hover:border-vusion-red/25 hover:shadow-[0_0_40px_rgba(204,0,0,0.08)]",
        className
      )}
    >
      {/* Image area */}
      <div className={cn(
        "relative overflow-hidden",
        variant === "compact" ? "aspect-square" : "aspect-[4/3]"
      )}>
        <ImagePlaceholder title={title} isFlagship={isFlagship} />

        {/* Badge */}
        {badge && (
          <div className="absolute top-4 left-4">
            <Badge variant={isFlagship ? "red" : "dark"}>{badge}</Badge>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-vusion-red/0 group-hover:bg-vusion-red/5 transition-colors duration-300" aria-hidden="true" />
      </div>

      {/* Info */}
      <div className="p-5">
        <p className="font-monument text-[0.6rem] uppercase tracking-[0.2em] text-vusion-red mb-1.5">
          {type}
        </p>
        <h3 className="font-monument text-xl uppercase text-white leading-tight">
          {title}
          {subtitle && (
            <span className="block text-sm text-white/40 mt-0.5">{subtitle}</span>
          )}
        </h3>

        {variant !== "compact" && (
          <p className="font-machina text-sm text-white/50 mt-2 mb-4 line-clamp-2 leading-relaxed">
            {shortDescription}
          </p>
        )}

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
          <span className="font-monument text-lg text-white">{priceDisplay}</span>
          <span className="font-monument text-[0.6rem] uppercase tracking-[0.15em] text-white/40 group-hover:text-vusion-red transition-colors duration-200">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
