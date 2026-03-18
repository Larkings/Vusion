import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

// ─── Types ─────────────────────────────────────────────────────────────────

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Renders the button in a loading state */
  isLoading?: boolean;
  /** Renders as full width */
  fullWidth?: boolean;
}

// ─── Variant / size maps ───────────────────────────────────────────────────

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-vusion-red text-white hover:bg-vusion-red-hover active:scale-[0.98] shadow-[0_0_20px_rgba(204,0,0,0.3)] hover:shadow-[0_0_30px_rgba(204,0,0,0.5)]",
  outline:
    "border border-vusion-red text-vusion-red hover:bg-vusion-red hover:text-white active:scale-[0.98]",
  ghost:
    "text-white/70 hover:text-white underline-offset-4 hover:underline",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-[0.15em]",
  md: "px-6 py-3 text-sm tracking-[0.15em]",
  lg: "px-8 py-4 text-sm tracking-[0.2em]",
  xl: "px-10 py-5 text-base tracking-[0.2em]",
};

// ─── Component ─────────────────────────────────────────────────────────────

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          // Base
          "inline-flex items-center justify-center gap-2",
          "rounded-[20px]",
          "font-monument uppercase",
          "transition-all duration-200 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vusion-red focus-visible:ring-offset-2 focus-visible:ring-offset-vusion-black",
          "disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100",
          "cursor-pointer select-none",
          // Variant
          variants[variant],
          // Size
          sizes[size],
          // Full width
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            <span>Loading…</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
export type { ButtonProps, ButtonVariant, ButtonSize };
