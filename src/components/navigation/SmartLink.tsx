"use client";

import Link, { type LinkProps } from "next/link";
import { useState } from "react";
import { markRoutePrefetched } from "./FreshRouteSync";

type SmartLinkProps = LinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: React.ReactNode;
  };

export function SmartLink({
  href,
  prefetch,
  onMouseEnter,
  onFocus,
  onTouchStart,
  children,
  ...rest
}: SmartLinkProps) {
  const [intentPrefetch, setIntentPrefetch] = useState(false);

  const triggerPrefetch = () => {
    if (!intentPrefetch) {
      setIntentPrefetch(true);
    }
    if (typeof href === "string" && href.startsWith("/")) {
      markRoutePrefetched(href);
    }
  };

  return (
    <Link
      href={href}
      prefetch={prefetch ?? (intentPrefetch ? true : undefined)}
      onMouseEnter={(e) => {
        triggerPrefetch();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        triggerPrefetch();
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        triggerPrefetch();
        onTouchStart?.(e);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
