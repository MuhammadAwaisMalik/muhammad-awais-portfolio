import type { SimpleIcon } from "simple-icons";
import { cn } from "@/lib/utils";

interface BrandIconProps {
  icon: SimpleIcon;
  title?: string;
  className?: string;
  colored?: boolean;
}

export function BrandIcon({
  icon,
  title,
  className,
  colored = true,
}: BrandIconProps) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={title ?? icon.title}
      className={cn("size-5 shrink-0", className)}
      fill={colored ? `#${icon.hex}` : "currentColor"}
    >
      <title>{title ?? icon.title}</title>
      <path d={icon.path} />
    </svg>
  );
}
