import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function Logo({
  variant = "dark",
  compact = false,
  className,
}: LogoProps) {
  const isLight = variant === "light";

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="12"
          fill={isLight ? "#125442" : "#0B3B2E"}
          stroke="#C6973F"
          strokeWidth="1.5"
        />
        {/* Compass-Lotus Emblem representing Sri Lanka & Global Journeys */}
        <path
          d="M22 8.5L25.4 18.6L35.5 22L25.4 25.4L22 35.5L18.6 25.4L8.5 22L18.6 18.6L22 8.5Z"
          stroke="#C6973F"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="22" r="3.2" fill="#C6973F" />
        <path
          d="M15.2 15.2L19.5 19.5M28.8 15.2L24.5 19.5M15.2 28.8L19.5 24.5M28.8 28.8L24.5 24.5"
          stroke={isLight ? "#FAF7F2" : "#E6F0EC"}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-semibold tracking-wide sm:text-2xl",
            isLight ? "text-[#FAF7F2]" : "text-[#0B3B2E]"
          )}
        >
          Hue Craft
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em]",
              isLight ? "text-[#C6973F]" : "text-[#8B6B29]"
            )}
          >
            Travels &amp; Tourism
          </span>
        )}
      </div>
    </div>
  );
}
