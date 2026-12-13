// =============================================================================
// Acelo Logistics — /scan QR Landing Page Campaign Configuration
// =============================================================================
//
// TO SWITCH THE DEFAULT CAMPAIGN:
// Change the value of `ACTIVE_CAMPAIGN` below and redeploy. No other code
// changes are required.
//
// Query parameter override:
//   /scan?c=cds    -> forces the "cds" campaign
//   /scan?c=event  -> forces the "event" campaign
//   /scan?c=other  -> unknown keys safely fall back to ACTIVE_CAMPAIGN
// =============================================================================

export type CampaignId = "default" | "cds" | "event";

/**
 * Edit this ONE line to change the active campaign for /scan, then redeploy.
 */
export const ACTIVE_CAMPAIGN: CampaignId = "default";

/**
 * Fill in your live form URLs below.
 */
export const ACELO_CONNECT_FORM_URL = "[ACELO CONNECT FORM URL]";
export const FLEET_PARTNER_FORM_URL = "[FLEET PARTNER FORM URL]";

export const ACELO_WHATSAPP_NUMBER = "2348103115430";
export const ACELO_PHONE_DISPLAY = "0810 311 5430";
export const ACELO_PHONE_TEL = "tel:+2348103115430";

export function buildScanWhatsAppUrl(message: string): string {
  return `https://wa.me/${ACELO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns true only when a configured link is non-empty and not a `[PLACEHOLDER]`.
 * Used to hide cards whose form URLs haven't been filled in yet instead of
 * rendering broken links.
 */
export function isConfiguredUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) return false;
  return true;
}

export interface ScanCampaign {
  id: CampaignId;
  headline: string;
  subline: string;
  primaryLabel: string;
  primaryUrl: string;
  whatsappMessage: string;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Acelo, I scanned your QR (default) and I'd like to book a ride.";
const CDS_WHATSAPP_MESSAGE =
  "Hi Acelo, I scanned your QR (cds) and I'd like to book a ride.";
const EVENT_WHATSAPP_MESSAGE =
  "Hi Acelo, I scanned your QR (event) and I'd like to book transport for my event.";

export const SCAN_CAMPAIGNS: Record<CampaignId, ScanCampaign> = {
  default: {
    id: "default",
    headline: "Moving people across Nigeria, on time",
    subline:
      "Event transport, staff shuttles, vehicle hire & interstate trips — book in minutes.",
    primaryLabel: "Book on WhatsApp",
    primaryUrl: buildScanWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE),
    whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
  },
  cds: {
    id: "cds",
    headline: "Shared rides for corpers & students",
    subline:
      "Safe, affordable Acelo Connect shuttles from your CDS venue and campus.",
    primaryLabel: "Register for Acelo Connect",
    primaryUrl: ACELO_CONNECT_FORM_URL,
    whatsappMessage: CDS_WHATSAPP_MESSAGE,
  },
  event: {
    id: "event",
    headline: "Seamless transport for your event",
    subline:
      "Vetted buses, cars and professional pilots for conferences, weddings & crews.",
    primaryLabel: "Book transport for your event",
    primaryUrl: buildScanWhatsAppUrl(EVENT_WHATSAPP_MESSAGE),
    whatsappMessage: EVENT_WHATSAPP_MESSAGE,
  },
};

/**
 * Resolves a `?c=` query parameter to a valid campaign, falling back to
 * `ACTIVE_CAMPAIGN` for missing or unknown values.
 */
export function resolveScanCampaign(
  campaignParam?: string | string[],
): ScanCampaign {
  const raw = Array.isArray(campaignParam) ? campaignParam[0] : campaignParam;
  const key = raw?.trim().toLowerCase();

  if (key && Object.prototype.hasOwnProperty.call(SCAN_CAMPAIGNS, key)) {
    return SCAN_CAMPAIGNS[key as CampaignId];
  }

  return SCAN_CAMPAIGNS[ACTIVE_CAMPAIGN];
}
