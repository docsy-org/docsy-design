import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

/**
 * Status and labels. The tinted variants (`soft`, `success`, `warning`,
 * `info`, `destructive`) are for status; solid `default` is for emphasis,
 * such as "Current plan" or "New".
 */
const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground [a]:hover:bg-[color-mix(in_oklch,var(--primary),black_10%)]",
        soft: "bg-primary/10 text-link ring-1 ring-primary/15 ring-inset dark:bg-primary/20",
        secondary:
          "bg-secondary text-secondary-foreground ring-1 ring-border ring-inset [a]:hover:bg-muted",
        success:
          "bg-success/10 text-success ring-1 ring-success/20 ring-inset dark:bg-success/15",
        warning:
          "bg-warning/10 text-warning ring-1 ring-warning/25 ring-inset dark:bg-warning/15",
        info: "bg-info/10 text-info ring-1 ring-info/20 ring-inset dark:bg-info/15",
        destructive:
          "bg-destructive/10 text-destructive ring-1 ring-destructive/20 ring-inset focus-visible:ring-destructive/20 dark:bg-destructive/20 [a]:hover:bg-destructive/20",
        outline:
          "border-border bg-card text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-link underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
