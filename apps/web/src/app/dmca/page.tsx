import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Copyright and DMCA Policy",
  description: "How to report copyright infringement on KhelDuniya."
};

export default function DmcaPage() {
  return (
    <LegalPage
      title="Copyright / DMCA policy"
      intro="KhelDuniya publishes only original or properly licensed games. If you believe content on KhelDuniya infringes your copyright, tell us and we will act quickly."
      sections={[
        {
          heading: "How to report",
          body: `Email ${brand.contactEmail} with: your name and contact details, a description of the copyrighted work, the exact KhelDuniya URL, a statement that you believe in good faith the use is not authorized, and a statement that your notice is accurate and you are the rights owner or authorized to act for them.`
        },
        {
          heading: "What happens next",
          body: "We review valid notices promptly, remove or disable access to infringing content, and notify the uploader where applicable. Repeat infringers lose publishing access."
        },
        {
          heading: "Counter-notice",
          body: "If your content was removed and you believe it was a mistake, email us with your contact details, the removed URL, and a statement under penalty of perjury that the removal was in error."
        }
      ]}
    />
  );
}
