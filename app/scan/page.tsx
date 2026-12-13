import type { Metadata } from "next";
import Link from "next/link";
import {
  ACELO_CONNECT_FORM_URL,
  ACELO_PHONE_DISPLAY,
  ACELO_PHONE_TEL,
  FLEET_PARTNER_FORM_URL,
  buildScanWhatsAppUrl,
  isConfiguredUrl,
  resolveScanCampaign,
} from "@/config/scan-campaigns";
import {
  ScanPageViewTracker,
  ScanTrackedLink,
} from "@/components/scan/ScanAnalytics";
import { siteUrl } from "@/lib/seo";

type ScanSearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: ScanSearchParams;
}): Promise<Metadata> {
  const params = await searchParams;
  const campaign = resolveScanCampaign(params.c);
  const fullTitle = `${campaign.headline} | Acelo Logistics`;
  const url = `${siteUrl}/scan`;

  return {
    title: campaign.headline,
    description: campaign.subline,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: campaign.subline,
      url,
      siteName: "Acelo Logistics",
      locale: "en_NG",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description: campaign.subline,
    },
  };
}

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.17 8.17 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24Zm-3.52 3.66c-.16 0-.43.06-.66.31-.22.25-.85.84-.85 2.04s.88 2.36 1 2.52c.12.16 1.72 2.64 4.19 3.71.59.25 1.04.4 1.4.52.59.19 1.13.16 1.56.1.48-.07 1.48-.61 1.69-1.2.21-.59.21-1.09.15-1.2-.06-.11-.23-.17-.48-.29-.25-.12-1.48-.73-1.71-.81-.23-.08-.39-.12-.56.12-.16.24-.64.81-.78.98-.14.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.38.11-.51.11-.11.25-.29.38-.44.13-.15.17-.26.25-.42.08-.16.04-.31-.02-.43-.06-.12-.55-1.32-.76-1.81-.2-.48-.4-.41-.56-.42h-.42Z" />
    </svg>
  );
}

function UsersGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function BusGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="4" width="18" height="13" rx="3" />
      <path d="M3 11h18" />
      <path d="M7 17v2" />
      <path d="M17 17v2" />
      <circle cx="7.5" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="14" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PhoneGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function ChevronRightGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
    </svg>
  );
}

function ArrowRightGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4.5 10h11M11 5.5 15.5 10 11 14.5" />
    </svg>
  );
}

export default async function ScanPage({
  searchParams,
}: {
  searchParams: ScanSearchParams;
}) {
  const params = await searchParams;
  const campaign = resolveScanCampaign(params.c);
  const whatsappUrl = buildScanWhatsAppUrl(campaign.whatsappMessage);
  const primaryHref = isConfiguredUrl(campaign.primaryUrl)
    ? campaign.primaryUrl
    : whatsappUrl;
  const isPrimaryWhatsApp = primaryHref.startsWith("https://wa.me/");

  const actionCards = [
    {
      id: "book_ride",
      title: "Book a ride",
      subtitle: "Chat with dispatch on WhatsApp",
      href: whatsappUrl,
      icon: <WhatsAppGlyph className="h-5 w-5" />,
    },
    {
      id: "acelo_connect",
      title: "Acelo Connect: shared rides for corpers & students",
      subtitle: "Affordable campus & CDS routes",
      href: ACELO_CONNECT_FORM_URL,
      icon: <UsersGlyph className="h-5 w-5" />,
    },
    {
      id: "fleet_partner",
      title: "Become a fleet partner",
      subtitle: "Earn with your vehicle on Acelo",
      href: FLEET_PARTNER_FORM_URL,
      icon: <BusGlyph className="h-5 w-5" />,
    },
    {
      id: "call_us",
      title: "Call us",
      subtitle: `${ACELO_PHONE_DISPLAY} · Direct line`,
      href: ACELO_PHONE_TEL,
      icon: <PhoneGlyph className="h-5 w-5" />,
    },
  ].filter((card) => isConfiguredUrl(card.href));

  return (
    <>
      <ScanPageViewTracker campaignId={campaign.id} />

      <header className="w-full rounded-b-[28px] bg-gradient-to-b from-[#0E1A3A] via-[#13296B] to-[#1F48E6] text-white shadow-[0_12px_32px_-12px_rgba(14,26,58,0.45)]">
        <div className="mx-auto w-full max-w-[440px] px-5 pt-7 pb-8">
          <Link
            href="/"
            prefetch={false}
            aria-label="Acelo Logistics home"
            className="inline-flex min-h-[44px] items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCFF00]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logos/acelo-logistics-wordmark.svg"
              alt="Acelo Logistics"
              width={132}
              height={32}
              fetchPriority="high"
              decoding="async"
              className="h-7 w-auto"
            />
          </Link>

          <h1 className="mt-5 font-[family-name:var(--font-cal-sans)] text-[28px] leading-[1.15] tracking-[-0.015em] text-white sm:text-[32px]">
            {campaign.headline}
          </h1>

          <p className="mt-2.5 text-[15px] leading-[1.45] text-[#E2EBFF]">
            {campaign.subline}
          </p>

          <div className="mt-6">
            <ScanTrackedLink
              href={primaryHref}
              campaignId={campaign.id}
              action="primary_cta"
              className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#CCFF00] px-5 py-3.5 text-center text-[16px] font-bold text-[#0E1A3A] shadow-[0_10px_24px_-6px_rgba(204,255,0,0.4)] transition-transform duration-150 hover:bg-[#d8ff38] active:scale-[0.985] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              {isPrimaryWhatsApp && (
                <WhatsAppGlyph className="h-5 w-5 shrink-0" />
              )}
              <span>{campaign.primaryLabel}</span>
              <ArrowRightGlyph className="h-5 w-5 shrink-0" />
            </ScanTrackedLink>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[440px] flex-1 px-5 py-6">
        <h2 className="sr-only">Quick actions</h2>
        <ul role="list" className="flex flex-col gap-3">
          {actionCards.map((card) => (
            <li key={card.id}>
              <ScanTrackedLink
                href={card.href}
                campaignId={campaign.id}
                action={card.id}
                className="group block rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1F48E6]"
              >
                <article className="flex min-h-[68px] items-center gap-3.5 rounded-2xl border border-[#0E1A3A]/10 bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(14,26,58,0.05)] transition-[transform,border-color,box-shadow] duration-150 group-hover:border-[#1F48E6]/45 group-hover:shadow-[0_6px_18px_rgba(31,72,230,0.10)] group-active:scale-[0.99]">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FF] text-[#1F48E6]"
                  >
                    {card.icon}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[15px] font-semibold leading-[1.3] text-[#0E1A3A]">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-[1.35] text-[#475569]">
                      {card.subtitle}
                    </p>
                  </div>

                  <ChevronRightGlyph className="h-5 w-5 shrink-0 text-[#1F48E6]/70 transition-transform duration-150 group-hover:translate-x-0.5" />
                </article>
              </ScanTrackedLink>
            </li>
          ))}
        </ul>
      </main>

      <footer className="mx-auto w-full max-w-[440px] px-5 pt-2 pb-8 text-center">
        <p className="font-[family-name:var(--font-cal-sans)] text-[14px] tracking-[0.02em] text-[#0E1A3A]">
          Seamless · Swift · Sure
        </p>

        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 text-[14px] text-[#475569]">
          <Link
            href="/"
            prefetch={false}
            className="inline-flex min-h-[44px] items-center px-1.5 font-medium text-[#1F48E6] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F48E6] rounded"
          >
            acelologistics.com
          </Link>
          <span aria-hidden="true">·</span>
          <ScanTrackedLink
            href={whatsappUrl}
            campaignId={campaign.id}
            action="footer_whatsapp"
            className="inline-flex min-h-[44px] items-center px-1.5 font-medium text-[#1F48E6] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F48E6] rounded"
          >
            WhatsApp {ACELO_PHONE_DISPLAY}
          </ScanTrackedLink>
        </div>
      </footer>
    </>
  );
}
