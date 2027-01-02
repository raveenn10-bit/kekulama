import type { Metadata } from "next";
import SeoIntentPage, { SeoFaq } from "@/components/seo/SeoIntentPage";

const url = "https://www.kekulamaecocabanagalle.com/cabana-near-galle-fort";

export const metadata: Metadata = {
  title: "Cabana Near Galle Fort | 12 Minutes by Car",
  description:
    "Private A-frame cabana 6.2 km from Galle Fort and 1.5 km from the Pinnaduwa expressway exit. See distances to Unawatuna and Jungle Beach.",
  keywords: ["cabana near galle fort", "stay near galle fort", "cabana near unawatuna", "pinnaduwa cabana"],
  alternates: { canonical: url },
  openGraph: {
    title: "Cabana Near Galle Fort | 12 Minutes by Car",
    description: "Private A-frame cabana 6.2 km from Galle Fort and 1.5 km from the Pinnaduwa expressway exit. See distances to Unawatuna and Jungle Beach.",
    url,
    type: "website",
    images: [{ url: "/images/cabana-garden.jpg", alt: "Garden and stone path at Kekulama Eco Cabana near Galle Fort" }],
  },
  twitter: { card: "summary_large_image", title: "Cabana Near Galle Fort | 12 Minutes by Car", description: "Private A-frame cabana 6.2 km from Galle Fort and 1.5 km from the Pinnaduwa expressway exit. See distances to Unawatuna and Jungle Beach.", images: ["/images/cabana-garden.jpg"] },
};

const faqs: SeoFaq[] = [
  {
    "question": "How far is Kekulama from Galle Fort?",
    "answer": "Kekulama is 6.2 km from Galle Fort, about 12 minutes by car depending on traffic."
  },
  {
    "question": "Which expressway exit is closest?",
    "answer": "The Pinnaduwa exit on the Southern Expressway (E01) is 1.5 km away, about two minutes by car."
  },
  {
    "question": "Is the cabana close to a beach?",
    "answer": "It is inland among tea hills, not on the beach. Unawatuna Beach is 7.5 km away, about 15 minutes, and Jungle Beach is 8.5 km away, about 18 minutes."
  },
  {
    "question": "Can the host arrange transport?",
    "answer": "Yes. Ask the host on WhatsApp about tuk-tuks, scooter rental or taxi transfers before you arrive."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: "Cabana Near Galle Fort | 12 Minutes by Car",
      description: "Private A-frame cabana 6.2 km from Galle Fort and 1.5 km from the Pinnaduwa expressway exit. See distances to Unawatuna and Jungle Beach.",
      isPartOf: { "@id": "https://www.kekulamaecocabanagalle.com/#website" },
      about: { "@id": "https://www.kekulamaecocabanagalle.com/#business" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kekulamaecocabanagalle.com" },
        { "@type": "ListItem", position: 2, name: "Cabana Near Galle Fort", item: url },
      ],
    },
  ],
};

export default function CabanaNearGalleFortPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SeoIntentPage
        eyebrow={"Pinnaduwa · Galle"}
        title={"A quiet cabana"}
        accent={"12 minutes from Galle Fort."}
        intro={"Kekulama sits among the tea hills of Pinnaduwa, 6.2 km from Galle Fort and 1.5 km from the Southern Expressway exit. Spend the day at the Fort or the beach, then sleep away from the traffic."}
        heroImage={"/images/cabana-garden.jpg"}
        heroAlt={"Garden and stone path at Kekulama Eco Cabana near Galle Fort"}
        packageName={"Night Stay, A/C"}
        price={"10,000"}
        priceNote={"One night; Non-A/C option LKR 8,000"}
        bookingPackage={"Night Stay — A/C"}
        features={["1.5 km from the Pinnaduwa expressway exit", "Free private parking", "Private cabana with loft bedroom", "A/C and hot-water shower", "Starlink Wi-Fi", "Transport arranged on request"]}
        highlights={[{"title": "Galle Fort", "copy": "Walk the Dutch ramparts and see the lighthouse. Late afternoon suits a sunset walk, and check-in is open from 3:30 PM."}, {"title": "Unawatuna Beach", "copy": "A swimming bay with restaurants along the sand, about 15 minutes from the cabana."}, {"title": "Jungle Beach and Rumassala", "copy": "A smaller, secluded bay near the Peace Pagoda, about 18 minutes away."}, {"title": "Arriving by expressway", "copy": "Leave the E01 at Pinnaduwa. The cabana is about two minutes from the exit, so there is no need to drive through Galle town."}]}
        table={{"heading": "Distances from Kekulama", "note": "Driving times are estimates and change with traffic.", "columns": ["Place", "Distance", "By car"], "rows": [["Pinnaduwa expressway exit (E01)", "1.5 km", "2 minutes"], ["Galle Fort", "6.2 km", "12 minutes"], ["Unawatuna Beach", "7.5 km", "15 minutes"], ["Jungle Beach, Rumassala", "8.5 km", "18 minutes"], ["Koggala Lake", "12 km", "20 minutes"]]}}
        relatedHref={"/galle-cabana-prices"}
        relatedLabel={"Compare all prices"}
        faqs={faqs}
      />
    </>
  );
}
