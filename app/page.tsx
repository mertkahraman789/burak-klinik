import { headers } from "next/headers";
import Home from "./home-redesign";
import { FAQ_ITEMS, SITE_URL } from "@/lib/site-content";

export default async function HomePage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#sss`,
    "mainEntity": FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <>
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Home />
    </>
  );
}
