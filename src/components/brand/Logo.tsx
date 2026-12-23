import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Official elsewhere Travels & Tours vector brand mark.
 * Uses outlined-path SVG assets exported from the brand suite (zero font dependency):
 * - variant="dark"  -> Forest green (#0B3B2E) + Gold pin (#C6923C) for Cream/White surfaces
 * - variant="light" -> Cream (#F7F5E9) + Sun gold (#E3B85C) for Forest green (#0B3B2E) surfaces
 */
export function Logo({
  variant = "dark",
  compact = false,
  className,
}: LogoProps) {
  const isLight = variant === "light";

  if (compact) {
    return (
      <img
        src={isLight ? "/brand/icon-cream.svg" : "/brand/icon-green.svg"}
        alt="elsewhere Travels & Tours"
        width={44}
        height={32}
        decoding="async"
        className={cn("block h-8 w-auto shrink-0 select-none", className)}
      />
    );
  }

  return (
    <img
      src={isLight ? "/brand/logo-cream.svg" : "/brand/logo-green.svg"}
      alt="elsewhere Travels & Tours"
      width={isLight ? 116 : 118}
      height={54}
      decoding="async"
      className={cn(
        "block h-11 w-auto shrink-0 select-none sm:h-[52px]",
        className
      )}
    />
  );
}
