import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-b from-gold-400 to-gold-600 text-navy-950 shadow-[0_8px_30px_-6px_rgba(245,197,66,0.6)] hover:shadow-[0_10px_44px_-4px_rgba(245,197,66,0.85)] hover:-translate-y-0.5",
        electric:
          "bg-gradient-to-b from-electric-400 to-electric-600 text-white shadow-[0_8px_30px_-6px_rgba(46,139,255,0.6)] hover:shadow-[0_10px_44px_-4px_rgba(46,139,255,0.85)] hover:-translate-y-0.5",
        ghost:
          "glass text-white hover:bg-white/10 hover:border-white/25",
        outline:
          "border border-gold/40 text-gold hover:bg-gold/10 hover:border-gold",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-11 px-6",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { buttonVariants };
