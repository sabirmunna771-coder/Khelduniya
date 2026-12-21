import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How KhelDuniya collects, uses and protects your data."
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="This policy explains what data KhelDuniya collects, why, and the choices you have. We collect the minimum needed to run a free games portal."
      sections={[
        {
          heading: "Data we collect",
          body: "Guest play needs no account. We store favorites, recently played games and your ratings in your browser local storage on your device. We collect anonymous first-party analytics events (game impressions, clicks, plays, playtime, searches) with a random session id to rank games and improve the portal. If you create an account in a future version, we will store your email and profile details needed to run the account."
        },
        {
          heading: "Cookies and advertising",
          body: "We use cookies for consent choices and analytics. When advertising is enabled, ad partners may use cookies to measure and personalize ads according to their own policies; you can decline non-essential cookies in the consent banner."
        },
        {
          heading: "How we use data",
          body: "To operate and secure the site, rank and recommend games, measure performance, prevent abuse, and communicate with you if you contact us. We do not sell your personal data."
        },
        {
          heading: "Your choices",
          body: `Clear your browser storage to remove favorites and recent games. Decline cookies in the banner. For access or deletion requests, email ${brand.contactEmail}.`
        },
        {
          heading: "Children",
          body: "KhelDuniya is a general-audience service with family-friendly games and age ratings on every game page. We do not knowingly collect personal data from children."
        }
      ]}
    />
  );
}
