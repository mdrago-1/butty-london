export const SHOP_NAME = "Butty & Co";
export const SHOP_NAME_DISPLAY = "Butty & Co.";
export const SHOP_TAGLINE = "Sandwich & Juice Bar";
export const SHOP_STREET = "19 Replingham Road";
export const SHOP_AREA = "Southfields";
export const SHOP_POSTCODE = "SW18 5LT";
export const SHOP_CITY = "London";
export const SHOP_LAT = 51.444986;
export const SHOP_LNG = -0.20507;
export const SHOP_URL = "https://www.butty.london";

export const SHOP_ADDRESS_LINE = `${SHOP_STREET}, ${SHOP_AREA}, ${SHOP_POSTCODE}`;
export const SHOP_ADDRESS_SHORT = `${SHOP_STREET} · ${SHOP_AREA} · ${SHOP_POSTCODE}`;

const mapsQuery = encodeURIComponent(`${SHOP_NAME}, ${SHOP_ADDRESS_LINE}`);

export const SHOP_MAPS_SEARCH = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const SHOP_MAPS_DIR = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const SHOP_MAPS_EMBED = `https://maps.google.com/maps?q=${mapsQuery}&z=17&output=embed`;

export function localBusinessJsonLd(_renovating?: boolean) {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: SHOP_NAME,
    alternateName: SHOP_NAME_DISPLAY,
    description: `${SHOP_TAGLINE} in ${SHOP_AREA}, ${SHOP_CITY}.`,
    url: SHOP_URL,
    image: `${SHOP_URL}/og.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SHOP_STREET,
      addressLocality: SHOP_AREA,
      addressRegion: "Greater London",
      postalCode: SHOP_POSTCODE,
      addressCountry: "GB",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SHOP_LAT,
      longitude: SHOP_LNG,
    },
    hasMap: SHOP_MAPS_SEARCH,
    servesCuisine: "Sandwiches",
    priceRange: "£",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "16:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "09:00",
        closes: "16:00",
      },
    ],
  };
}

/** Plain-text shop details for assistants that do not run the page. */
export function shopForBotsText(orderAheadUrl?: string | null) {
  const lines = [
    `# ${SHOP_NAME}`,
    "",
    `> ${SHOP_TAGLINE} at ${SHOP_ADDRESS_LINE}, ${SHOP_CITY}. Open Monday to Friday 8am–4pm, Saturday and Sunday 9am–4pm.`,
    "",
    `Website: ${SHOP_URL}`,
    "",
  ];
  if (orderAheadUrl) {
    lines.push(`Order ahead: ${orderAheadUrl}`, "");
  } else {
    lines.push("Order at the counter at 19 Replingham Road.", "");
  }
  return lines.join("\n");
}
