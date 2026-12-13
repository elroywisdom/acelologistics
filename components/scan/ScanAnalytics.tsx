"use client";

import { useEffect, useRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { track } from "@vercel/analytics";
import type { CampaignId } from "@/config/scan-campaigns";

export function ScanPageViewTracker({ campaignId }: { campaignId: CampaignId }) {
  const firedRef = useRef<string | null>(null);

  useEffect(() => {
    if (firedRef.current === campaignId) return;
    firedRef.current = campaignId;
    track("scan_page_view", { campaign: campaignId });
  }, [campaignId]);

  return null;
}

interface ScanTrackedLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  campaignId: CampaignId;
  action: string;
  children: ReactNode;
}

export function ScanTrackedLink({
  href,
  campaignId,
  action,
  onClick,
  children,
  ...rest
}: ScanTrackedLinkProps) {
  const isExternalHttp = /^https?:\/\//i.test(href);

  return (
    <a
      href={href}
      target={isExternalHttp ? "_blank" : undefined}
      rel={isExternalHttp ? "noopener noreferrer" : undefined}
      onClick={(event) => {
        // Vercel Analytics Pro allows at most 2 properties per custom event.
        track("scan_cta_tap", {
          campaign: campaignId,
          action,
        });
        onClick?.(event);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
