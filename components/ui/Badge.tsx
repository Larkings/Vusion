import { cn } from "@/lib/utils";

type BadgeVariant = "red" | "outline" | "dark";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  red: "bg-vusion-red text-white",
  outline: "border border-white/20 text-white/60",
  dark: "bg-vusion-gray-800 text-white/60",
};

export default function Badge({
  children,
  variant = "dark",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block font-monument text-[0.6rem] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
