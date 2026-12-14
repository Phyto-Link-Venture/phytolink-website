/** Shared facts about the business, used by metadata, JSON-LD, sitemap and llms.txt. */
export const SITE_URL = "https://phytolink-venture.com";
export const CHATBRANCH_APP_URL = "https://chatbranch.phytolink-venture.com";
export const TUMPANGLAH_APP_URL = "https://tumpanglah.phytolink-venture.com";

export const ORG = {
  name: "Phyto Link Venture",
  legalId: "202503038465 (TR0316513-W)",
  email: "phytolinkventure@gmail.com",
  phone: "+601133199692",
  whatsapp: "https://wa.me/601133199692",
  address: {
    streetAddress: "74, Lorong Bawal Tambak, Taman Gadung Permai 1A",
    addressLocality: "Klang",
    postalCode: "41100",
    addressRegion: "Selangor",
    addressCountry: "MY",
  },
};

export function jsonLd(data: unknown) {
  // Escape "<" so a value can never close the <script> tag.
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
