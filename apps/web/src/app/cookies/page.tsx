import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How KhelDuniya uses cookies and local storage."
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie policy"
      intro="KhelDuniya uses a small number of cookies and browser local storage items to make the portal work and to understand which games players love."
      sections={[
        {
          heading: "Essential storage",
          body: "Your cookie consent choice, favorites, recently played games and ratings are stored in your browser local storage. These stay on your device and make guest play work without an account."
        },
        {
          heading: "Analytics",
          body: "Anonymous first-party events (impressions, clicks, plays, playtime) with a random session id help us rank games fairly. No cross-site tracking by us."
        },
        {
          heading: "Advertising cookies",
          body: "When ads are enabled, advertising partners may set cookies to measure campaigns and, where you consent, personalize ads. You can decline non-essential cookies in the consent banner or clear cookies in your browser settings."
        },
        {
          heading: "Managing cookies",
          body: "Use your browser settings to block or delete cookies at any time. Blocking essential storage may reset favorites and recent games."
        }
      ]}
    />
  );
}
