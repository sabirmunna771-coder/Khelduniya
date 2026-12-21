import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact the KhelDuniya team about games, publishing, advertising or support."
};

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact us"
      intro={`Questions, feedback, a broken game, or you want to publish your game on KhelDuniya? Email us at ${brand.contactEmail} and we will reply as soon as we can.`}
      sections={[
        {
          heading: "Game developers",
          body: "If you make HTML5 games and want them on KhelDuniya, email us with a playable link, a short description and your game size. Our developer portal with self-service uploads, analytics and revenue share is coming in Phase 2."
        },
        {
          heading: "Report a problem",
          body: "Use the Report button on any game page for broken games or inappropriate content, or email us with the game name and what went wrong."
        },
        {
          heading: "Advertising",
          body: "For advertising and sponsorship enquiries, email us with your company name and campaign goals."
        }
      ]}
    />
  );
}
