import type { Metadata } from "next";
import SeoIntentPage, { SeoFaq } from "@/components/seo/SeoIntentPage";

const url = "https://www.kekulamaecocabanagalle.com/galle-cabana-prices";

export const metadata: Metadata = {
  title: "Galle Cabana Prices | Day Out, Night & Meal Plans",
  description:
    "Kekulama cabana prices in Galle: day out from LKR 7,000, night stay from LKR 8,000, bed & breakfast LKR 11,000, honeymoon from LKR 20,000.",
  keywords: ["galle cabana price", "cabana in galle price", "day out cabana price galle", "night stay cabana galle"],
  alternates: { canonical: url },
  openGraph: {
    title: "Galle Cabana Prices | Day Out, Night & Meal Plans",
    description: "Kekulama cabana prices in Galle: day out from LKR 7,000, night stay from LKR 8,000, bed & breakfast LKR 11,000, honeymoon from LKR 20,000.",
    url,
    type: "website",
    images: [{ url: "/images/cabana-front.jpg", alt: "Front view of the Kekulama A-frame cabana in Pinnaduwa, Galle" }],
  },
  twitter: { card: "summary_large_image", title: "Galle Cabana Prices | Day Out, Night & Meal Plans", description: "Kekulama cabana prices in Galle: day out from LKR 7,000, night stay from LKR 8,000, bed & breakfast LKR 11,000, honeymoon from LKR 20,000.", images: ["/images/cabana-front.jpg"] },
};

const faqs: SeoFaq[] = [
  {
    "question": "How much does a cabana in Galle cost at Kekulama?",
    "answer": "A day out costs LKR 7,000 without A/C or LKR 8,000 with A/C. A night stay costs LKR 8,000 without A/C or LKR 10,000 with A/C. Meal plans run from LKR 11,000 to LKR 15,000 per night."
  },
  {
    "question": "What is the cheapest way to stay overnight?",
    "answer": "The Non-A/C Night Stay at LKR 8,000 is the lowest overnight rate. It includes the loft bedroom, Smart TV, JBL audio and hot water."
  },
  {
    "question": "Which price includes meals?",
    "answer": "Bed & Breakfast at LKR 11,000 includes breakfast, Half Board at LKR 13,000 adds dinner, and Full Board at LKR 15,000 includes breakfast, lunch and dinner. All three include A/C."
  },
  {
    "question": "What are the day-out and overnight times?",
    "answer": "Day Out runs from 9:00 AM to 3:00 PM. Overnight check-in is from 3:30 PM and check-out is by 9:30 AM."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: "Galle Cabana Prices | Day Out, Night & Meal Plans",
      description: "Kekulama cabana prices in Galle: day out from LKR 7,000, night stay from LKR 8,000, bed & breakfast LKR 11,000, honeymoon from LKR 20,000.",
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
        { "@type": "ListItem", position: 2, name: "Galle Cabana Prices", item: url },
      ],
    },
  ],
};

export default function GalleCabanaPricesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SeoIntentPage
        eyebrow={"Direct rates · Galle"}
        title={"Galle cabana prices,"}
        accent={"in one clear list."}
        intro={"Kekulama is a private A-frame cabana in Pinnaduwa, Galle. A day out starts at LKR 7,000 and a night stay starts at LKR 8,000. Compare every package below, then check your date."}
        heroImage={"/images/cabana-front.jpg"}
        heroAlt={"Front view of the Kekulama A-frame cabana in Pinnaduwa, Galle"}
        packageName={"Bed & Breakfast"}
        price={"11,000"}
        priceNote={"One night with A/C and breakfast"}
        bookingPackage={"Bed & Breakfast (B/B)"}
        features={["Private two-level A-frame cabana", "Loft bedroom and private bathroom", "Smart TV, JBL audio and Starlink Wi-Fi", "Kitchenette with refrigerator and cooker", "Hot-water shower", "Tea and coffee"]}
        highlights={[{"title": "Choose a day out if…", "copy": "You want a private place for six hours, from 9:00 AM to 3:00 PM, without an overnight stay."}, {"title": "Choose a night stay if…", "copy": "You plan to eat out in Galle or use the kitchenette yourself. Add A/C for LKR 2,000 more."}, {"title": "Choose a meal plan if…", "copy": "You would rather stay in. Breakfast is LKR 11,000, adding dinner makes it LKR 13,000, and adding lunch makes it LKR 15,000."}, {"title": "Choose honeymoon if…", "copy": "You want the room decorated with wine and a fruit basket, from LKR 20,000 for one night."}]}
        table={{"heading": "All Kekulama packages and prices", "note": "Prices are direct rates in Sri Lankan Rupees and depend on date availability.", "columns": ["Package", "Price (LKR)", "Time", "Includes"], "rows": [["Day Out, Non-A/C", "7,000", "9:00 AM–3:00 PM", "Cabana, kitchenette, tea and coffee"], ["Day Out, A/C", "8,000", "9:00 AM–3:00 PM", "A/C cabana, tea and coffee"], ["Night Stay, Non-A/C", "8,000", "3:30 PM–9:30 AM", "Loft bedroom, hot water, TV"], ["Night Stay, A/C", "10,000", "3:30 PM–9:30 AM", "A/C, loft bedroom, hot water, TV"], ["Bed & Breakfast", "11,000", "3:30 PM–9:30 AM", "A/C and breakfast"], ["Half Board", "13,000", "3:30 PM–9:30 AM", "A/C, breakfast and dinner"], ["Full Board", "15,000", "3:30 PM–9:30 AM", "A/C and three meals"], ["Honeymoon, without meals", "20,000", "One night", "Wine, fruit basket, room decoration"], ["Honeymoon, with meals", "25,000", "One night", "Meals, wine, fruit basket, room decoration"]]}}
        relatedHref={"/cabana-near-galle-fort"}
        relatedLabel={"See what is nearby"}
        faqs={faqs}
      />
    </>
  );
}
