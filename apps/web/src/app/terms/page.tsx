import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using KhelDuniya free browser games."
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      intro="By using KhelDuniya you agree to these terms. If you do not agree, please do not use the site."
      sections={[
        {
          heading: "The service",
          body: "KhelDuniya provides free browser games for personal entertainment. Games may be added, changed or removed at any time. Some catalogue entries are marked coming soon until their playable build is published."
        },
        {
          heading: "Acceptable use",
          body: "Do not cheat, exploit bugs to harm other players, scrape or re-host our games, upload unlawful content, or attempt to break the site security. Automated abuse may be blocked."
        },
        {
          heading: "Intellectual property",
          body: "Games, artwork, text and branding on KhelDuniya belong to KhelDuniya or the respective developers and licensors. You may play the games here; you may not copy, redistribute or sell them without written permission."
        },
        {
          heading: "Advertising",
          body: "The free service is supported by advertising shown around games and at natural breaks. Rewarded ads are always optional."
        },
        {
          heading: "Liability",
          body: "The service is provided as is without warranties. To the extent allowed by law, KhelDuniya is not liable for indirect losses from using the site."
        }
      ]}
    />
  );
}
