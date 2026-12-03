import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ComponentProps<"button">, "children" | "className"> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<ComponentProps<typeof Link>, "children" | "className"> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-[#F7F6F2] hover:bg-accent-hover",
  secondary:
    "bg-secondary-surface text-primary-text border border-border hover:border-accent/50",
  ghost:
    "bg-transparent text-secondary-text hover:text-primary-text hover:bg-secondary-surface",
  outline:
    "bg-transparent text-primary-text border border-border hover:border-accent hover:text-accent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
};

export function Button(props: ButtonProps) {
  const {
    children,
    className,
    variant = "primary",
    size = "md",
    ...rest
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-medium tracking-[-0.01em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if ("href" in props && props.href) {
    const { href, download, ...linkRest } = rest as ButtonAsLink & {
      download?: boolean | string;
    };

    if (download !== undefined) {
      return (
        <a
          href={href}
          download={download === true ? undefined : download}
          className={classes}
        >
          {children}
        </a>
      );
    }

    const isSpecialProtocol = /^(https?:|mailto:|tel:)/i.test(href);

    if (isSpecialProtocol) {
      const isHttp = /^https?:/i.test(href);

      return (
        <a
          href={href}
          className={classes}
          {...(isHttp
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      {children}
    </button>
  );
}
