import { cn } from "@/lib/utils";

interface Props {
  flag: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const SIZES = {
  sm: "h-7 w-7 text-base",
  md: "h-10 w-10 text-xl",
  lg: "h-14 w-14 text-3xl",
};

/** Circular glass chip holding an emoji flag — consistent across the site. */
export function TeamFlag({ flag, className, size = "md" }: Props) {
  return (
    <span
      className={cn(
        "inline-grid place-items-center rounded-full bg-white/10 ring-1 ring-white/15 shadow-inner shadow-black/30 leading-none",
        SIZES[size],
        className,
      )}
      aria-hidden
    >
      <span className="translate-y-[1px]">{flag}</span>
    </span>
  );
}
