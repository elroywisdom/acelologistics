import type { ReactNode } from "react";
import localFont from "next/font/local";

// Elms Sans (Google Fonts variable weight 400–700), self-hosted in app/fonts/
// alongside Cal Sans for zero third-party font latency on 3G and reliable offline builds.
const elmsSans = localFont({
  src: "../fonts/ElmsSans-Variable.woff2",
  variable: "--font-elms-sans",
  display: "swap",
  weight: "400 700",
});

export default function ScanLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${elmsSans.variable} min-h-dvh flex flex-col bg-[#F5F7FB] text-[#0E1A3A] [font-family:var(--font-elms-sans),ui-sans-serif,system-ui,sans-serif]`}
    >
      {children}
    </div>
  );
}
