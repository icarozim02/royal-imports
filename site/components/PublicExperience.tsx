import { Analytics } from "@vercel/analytics/next";
import { headers } from "next/headers";
import { WhatsAppTracking } from "@/components/analytics/WhatsAppTracking";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MOTION_BOOT } from "@/lib/motion";

/** Public-only scripts; admin pages do not hydrate the storefront's motion or analytics. */
export async function PublicExperience() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return <>
    <script nonce={nonce} dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
    <SmoothScroll />
    {process.env.SITE_ANALYTICS_ENABLED === "true" ? <WhatsAppTracking /> : null}
    {process.env.VERCEL === "1" && process.env.SITE_ANALYTICS_ENABLED === "true" ? <Analytics /> : null}
  </>;
}
