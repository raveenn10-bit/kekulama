import { MetadataRoute } from "next";

// Change lastModified only when that page's content really changes.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.kekulamaecocabanagalle.com";

  return [
    { url: `${baseUrl}`, lastModified: "2027-01-02", changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/book`, lastModified: "2026-12-16", changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/galle-cabana-prices`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/honeymoon-cabana-galle`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/day-out-cabana-galle`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/cabana-near-galle-fort`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/lagoon-crab-galle`, lastModified: "2026-11-22", changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: "2026-10-12", changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/terms`, lastModified: "2026-10-12", changeFrequency: "yearly", priority: 0.2 },
  ];
}
