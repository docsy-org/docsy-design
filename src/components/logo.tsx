import { useId } from "react";
import { cn } from "../lib/utils";

/**
 * The Docsy mark: a folded page on a purple tile. Decorative by default; give
 * it a `title` when it stands alone as a link's only content.
 */
function LogoMark({
  className,
  title,
  ...props
}: React.ComponentProps<"svg"> & { title?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 32 32"
      data-slot="logo-mark"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      className={cn("size-7 shrink-0", className)}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={`${id}-tile`} x1="0" y1="0" x2="32" y2="32">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="0.55" stopColor="#6e41db" />
          <stop offset="1" stopColor="#5326b8" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill={`url(#${id}-tile)`} />
      <path
        d="M11 7.5h6.6c.53 0 1.04.21 1.41.59l4.9 4.9c.38.37.59.88.59 1.41V23a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V9.5a2 2 0 0 1 2-2Z"
        fill="#fff"
      />
      <path
        d="M18.5 7.7V12a1.5 1.5 0 0 0 1.5 1.5h4.3"
        fill="none"
        stroke="#c4b5fd"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect x="12" y="16.5" width="8" height="1.8" rx=".9" fill="#6e41db" />
      <rect x="12" y="20.2" width="5" height="1.8" rx=".9" fill="#a78bfa" />
    </svg>
  );
}

/** The mark and the "Docsy" wordmark, side by side. */
function Logo({
  className,
  markClassName,
  ...props
}: React.ComponentProps<"span"> & { markClassName?: string }) {
  return (
    <span
      data-slot="logo"
      className={cn(
        "inline-flex items-center gap-2 text-[1.05rem] font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    >
      <LogoMark className={markClassName} />
      <span>Docsy</span>
    </span>
  );
}

export { Logo, LogoMark };
