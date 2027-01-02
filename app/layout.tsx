import type { Metadata } from "next";
import "./globals.css";
import PublicLayoutWrapper from "@/components/navigation/PublicLayoutWrapper";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kekulamaecocabanagalle.com"),
  title: {
    default: "Kekulama Eco Cabana Galle | Romantic Private Stay for Couples",
    template: "%s | Kekulama Eco Cabana Galle",
  },
  description:
    "Private A-frame eco cabana in Galle for couples, honeymoon stays and day outs. Tea-hill views, A/C options and direct packages from LKR 7,000.",
  keywords: [
    "kekulama eco cabana galle",
    "eco cabana galle",
    "cabana in galle",
    "best cabana in galle",
    "cabana in galle for couples",
    "couples day out galle cabana",
    "day out cabana galle",
    "honeymoon cabana galle sri lanka",
    "romantic cabana in galle for couples",
    "pinnaduwa cabana galle",
    "galle cabana price",
    "private cabana booking galle",
    "a-frame timber cabin galle",
    "eco lodge near galle fort",
    "sustainable travel sri lanka for foreigners",
    "tea estate resort galle",
    "best honeymoon stay in galle",
    "romantic getaway southern province sri lanka",
    "cabana near unawatuna beach",
    "booking.com kekulama eco cabana galle",
    "airbnb superhost eco cabana galle",
    "galle southern expressway airport transfer stay",
  ],
  authors: [{ name: "Kekulama Eco Cabana Galle Team" }],
  creator: "Kekulama Eco Cabana Galle",
  publisher: "Kekulama Eco Cabana Galle",
  applicationName: "Kekulama Eco Cabana",
  category: "Travel & Hospitality",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: "https://www.kekulamaecocabanagalle.com",
  },
  openGraph: {
    title: "Kekulama Eco Cabana Galle | Romantic Private Nature Stay",
    description:
      "A secluded tropical A-frame sanctuary for couples & international travelers in Pinnaduwa, Galle. Wake up to birdsong, tea hills, and pure serenity.",
    url: "https://www.kekulamaecocabanagalle.com",
    siteName: "Kekulama Eco Cabana Galle",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Kekulama Eco Cabana Galle - Romantic Nature Sanctuary in Galle Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kekulama Eco Cabana Galle | Private Couples Stay",
    description:
      "Secluded timber cabana in tranquil tea estate in Galle. Perfect romantic getaway for couples & foreign nature travelers.",
    images: ["/images/hero.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "googlefb5ea8e96cdbde57",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LodgingBusiness", "Resort", "BedAndBreakfast", "LocalBusiness", "Hotel"],
      "@id": "https://www.kekulamaecocabanagalle.com/#business",
      name: "Kekulama Eco Cabana Galle",
      alternateName: [
        "Kekulama Eco Cabana",
        "Kekulama Cabana Galle",
        "Kekulama Eco Lodge Galle",
        "Kekulama Galle Romantic Retreat"
      ],
      description:
        "Secluded private A-frame timber eco cabana nestled in tranquil tea hills in Pinnaduwa, Galle. Ideal for couples, honeymooners, day outs, and international nature seekers seeking authentic Sri Lankan serenity.",
      disambiguatingDescription:
        "Boutique timber A-frame couples eco cabana and romantic nature sanctuary on a private tea estate in Pinnaduwa, Galle, Sri Lanka, 2 minutes from the Southern Expressway exit and 12 minutes from Galle Fort.",
      url: "https://www.kekulamaecocabanagalle.com",
      logo: "https://www.kekulamaecocabanagalle.com/icon-512.png",
      image: [
        "https://www.kekulamaecocabanagalle.com/images/hero.jpg",
        "https://www.kekulamaecocabanagalle.com/images/loft-bedroom.jpg",
        "https://www.kekulamaecocabanagalle.com/images/cabana-front.jpg",
        "https://www.kekulamaecocabanagalle.com/images/cabana-garden.jpg",
        "https://www.kekulamaecocabanagalle.com/images/cabana-side.jpg"
      ],
      telephone: "+94756657000",
      email: "kekulamaecocabana@gmail.com",
      accommodationCategory: "A-frame Timber Eco Cabana",
      priceRange: "LKR 7,000 - 25,000",
      currenciesAccepted: "USD, EUR, GBP, LKR",
      paymentAccepted: "Cash, Bank Transfer, WhatsApp Direct, Booking.com, Airbnb",
      checkinTime: "15:30",
      checkoutTime: "09:30",
      petsAllowed: false,
      smokingAllowed: false,
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://www.kekulamaecocabanagalle.com/book",
          inLanguage: "en",
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform"
          ]
        },
        result: {
          "@type": "LodgingReservation",
          name: "Direct Cabana Reservation"
        }
      },
      audience: {
        "@type": "Audience",
        audienceType: "Couples, Honeymooners, International Travelers, Nature Enthusiasts, Digital Nomads"
      },
      areaServed: [
        {
          "@type": "AdministrativeArea",
          name: "Galle"
        },
        {
          "@type": "AdministrativeArea",
          name: "Southern Province, Sri Lanka"
        }
      ],
      knowsAbout: [
        "Eco Tourism in Galle Sri Lanka",
        "Romantic Honeymoon Stays in Galle",
        "Private Cabana Day Out in Galle",
        "A-frame Timber Eco Cabana",
        "Tea Plantation Sanctuary Retreats",
        "UNESCO World Heritage Galle Fort Excursions"
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cabana Packages & Rates",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Day Out Package (Non-A/C)",
            price: "7000",
            priceCurrency: "LKR",
            description: "Room access, tea garden views, kitchenette access, tea & coffee.",
            url: "https://www.kekulamaecocabanagalle.com/#packages"
          },
          {
            "@type": "Offer",
            name: "Day Out Package (A/C)",
            price: "8000",
            priceCurrency: "LKR",
            description: "Air-conditioned cabana, garden views, full smart amenities, tea & coffee.",
            url: "https://www.kekulamaecocabanagalle.com/#packages"
          },
          {
            "@type": "Offer",
            name: "Night Stay Package (Non-A/C)",
            price: "8000",
            priceCurrency: "LKR",
            description: "Overnight stay in timber loft, nature breeze, smart TV, hot water shower.",
            url: "https://www.kekulamaecocabanagalle.com/#packages"
          },
          {
            "@type": "Offer",
            name: "Night Stay Package (A/C)",
            price: "10000",
            priceCurrency: "LKR",
            description: "Air-conditioned cabana, overnight stay in loft, hot water booster shower, smart TV & kitchenette.",
            url: "https://www.kekulamaecocabanagalle.com/#packages"
          },
          {
            "@type": "Offer",
            name: "Bed & Breakfast (B/B)",
            price: "11000",
            priceCurrency: "LKR",
            description: "A/C overnight stay with Sri Lankan breakfast, 3:30 PM to 9:30 AM.",
            url: "https://www.kekulamaecocabanagalle.com/galle-cabana-prices"
          },
          {
            "@type": "Offer",
            name: "Half Board (H/B)",
            price: "13000",
            priceCurrency: "LKR",
            description: "A/C overnight stay with breakfast and dinner, 3:30 PM to 9:30 AM.",
            url: "https://www.kekulamaecocabanagalle.com/galle-cabana-prices"
          },
          {
            "@type": "Offer",
            name: "Full Board (F/B)",
            price: "15000",
            priceCurrency: "LKR",
            description: "A/C overnight stay with breakfast, lunch and dinner, 3:30 PM to 9:30 AM.",
            url: "https://www.kekulamaecocabanagalle.com/galle-cabana-prices"
          },
          {
            "@type": "Offer",
            name: "Honeymoon Package Without Meals",
            price: "20000",
            priceCurrency: "LKR",
            description: "One-night romantic stay with wine, fruit basket and romantic room decoration.",
            url: "https://www.kekulamaecocabanagalle.com/honeymoon-cabana-galle"
          },
          {
            "@type": "Offer",
            name: "Honeymoon Package With Meals",
            price: "25000",
            priceCurrency: "LKR",
            description: "One-night romantic stay with meals, wine, fruit basket and romantic room decoration.",
            url: "https://www.kekulamaecocabanagalle.com/honeymoon-cabana-galle"
          }
        ]
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "416/1, Pinnaduwa",
        addressLocality: "Galle",
        addressRegion: "Southern Province",
        postalCode: "80000",
        addressCountry: "LK"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 6.0779352,
        longitude: 80.2623579
      },
      hasMap: "https://maps.app.goo.gl/SjnALMB1tAHYKzkM6",
      sameAs: [
        "https://www.tripadvisor.com/Hotel_Review-g297896-d34099769-Reviews-Kekulama_Eco_Cabana-Galle_Galle_District_Southern_Province.html",
        "https://www.booking.com/searchresults.html?ss=Kekulama+Eco+Cabana+Galle+Sri+Lanka",
        "https://www.airbnb.com/rooms/1549628955214353080",
        "https://maps.app.goo.gl/SjnALMB1tAHYKzkM6",
        "https://www.facebook.com/Kekulamaecocabanagalle",
        "https://instagram.com/kekulamaecocabanagalle"
      ],
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Romantic Loft Bedroom with Nature View", value: true },
        { "@type": "LocationFeatureSpecification", name: "Air Conditioning & Ceiling Fan", value: true },
        { "@type": "LocationFeatureSpecification", name: "Free High-Speed Wi-Fi", value: true },
        { "@type": "LocationFeatureSpecification", name: "Hot Water Shower with Pressure Pump", value: true },
        { "@type": "LocationFeatureSpecification", name: "45-inch Smart TV with Netflix & YouTube", value: true },
        { "@type": "LocationFeatureSpecification", name: "JBL Bluetooth Sound System", value: true },
        { "@type": "LocationFeatureSpecification", name: "Kitchenette with Refrigerator & Gas Cooker", value: true },
        { "@type": "LocationFeatureSpecification", name: "Private Tea Plantation & Bird Sanctuary", value: true },
        { "@type": "LocationFeatureSpecification", name: "Authentic Ceylon Breakfast & Local Dining", value: true },
        { "@type": "LocationFeatureSpecification", name: "Airport Pick-up & Taxi Arrangement", value: true }
      ]
    },
    {
      "@type": "TouristDestination",
      "@id": "https://www.kekulamaecocabanagalle.com/#destination",
      name: "Galle, Sri Lanka",
      description: "Historic coastal city in Southern Sri Lanka famous for the UNESCO World Heritage Galle Dutch Fort, tropical beaches, and verdant tea estates.",
      sameAs: "https://en.wikipedia.org/wiki/Galle",
      containedInPlace: {
        "@type": "Country",
        name: "Sri Lanka"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.kekulamaecocabanagalle.com/#website",
      url: "https://www.kekulamaecocabanagalle.com",
      name: "Kekulama Eco Cabana Galle",
      publisher: {
        "@id": "https://www.kekulamaecocabanagalle.com/#business"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="font-ready"
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icon-48.png" sizes="48x48" type="image/png" />
        <link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/site.webmanifest" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Marcellus&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600&display=swap"
        />
        
        {/* Geographic & Local Search Meta Tags (GEO) */}
        <meta name="geo.region" content="LK-31" />
        <meta name="geo.placename" content="Galle, Southern Province, Sri Lanka" />
        <meta name="geo.position" content="6.0779352;80.2623579" />
        <meta name="ICBM" content="6.0779352, 80.2623579" />
        <meta name="city" content="Galle" />
        <meta name="state" content="Southern Province" />
        <meta name="country" content="Sri Lanka" />
        <meta name="zipcode" content="80000" />
        <meta name="geo.a1" content="Southern Province" />
        <meta name="geo.a2" content="Galle District" />

        {/* Dublin Core & Semantic Meta Tags (SEO / AEO) */}
        <meta name="DC.title" content="Kekulama Eco Cabana Galle" />
        <meta name="DC.description" content="Romantic Eco Cabana & Boutique Stay in Galle, Sri Lanka" />
        <meta name="DC.coverage" content="Galle, Sri Lanka" />
        <meta name="rating" content="general" />

        {/* LLM Knowledge Anchors for Answer & Generative Engines (AEO / GEO) */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Summary" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM Knowledge Base" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.openweathermap.org" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased bg-eucalyptus-50 text-sage-900 overflow-x-hidden selection:bg-mint-200 selection:text-forest-dark">
        <PublicLayoutWrapper>{children}</PublicLayoutWrapper>
        <Analytics />
        {/* New Year 2027 fireworks: 1 Jan 2027, 00:00 to 18:00 only. */}
        <script async src="/newyear-2027.js" data-tz="+05:30" data-colors="#ffd98a,#5ee6a8,#8fe3c4,#ff8fa0,#4cc9f0" />
      </body>
    </html>
  );
}
