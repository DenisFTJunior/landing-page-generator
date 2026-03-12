import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

interface SmartLinkProps {
  href: string;
  external?: boolean;
  className?: string;
  style?: CSSProperties & Record<string, string | number>;
  children: ReactNode;
  ariaLabel?: string;
}

export function SmartLink({ href, external, className, style, children, ariaLabel }: SmartLinkProps) {
  const isExternal = external ?? href.startsWith("http") ?? href.startsWith("//");

  if (isExternal) {
    return (
      <a
        href={href}
        className={className}
        style={style}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} style={style} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
