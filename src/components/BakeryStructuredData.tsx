import React from "react";
import { BAKERY_FAQS, MENU_ITEMS } from "@/data/menu";

export function BakeryStructuredData() {
  const bakerySchema = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: "The Bake & Beans by Ranjana Tudu",
    description:
      "A 100% homemade small-batch bakery operating from a home kitchen, specializing in strawberry glazed cheesecakes, dark cocoa fudge layer cakes, flaky butter croissants, sea-salt chocolate chunk cookies, and giftable bakery boxes. We do not brew or serve coffee drinks.",
    url: "https://thebakeandbeans.com",
    logo: "https://thebakeandbeans.com/images/logo-by-ranjana.png",
    image: "https://thebakeandbeans.com/images/hero-cheesecake.jpg",
    founder: {
      "@type": "Person",
      name: "Ranjana Tudu",
    },
    servesCuisine: "Homemade Bakery & Custom Desserts",
    priceRange: "₹₹",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    hasMenu: {
      "@type": "Menu",
      name: "Daily Homemade Bakery Menu",
      hasMenuItem: MENU_ITEMS.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        description: item.shortDesc,
        image: `https://thebakeandbeans.com${item.image}`,
        offers: {
          "@type": "Offer",
          price: item.price,
          priceCurrency: "INR",
        },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BAKERY_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bakerySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
