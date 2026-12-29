import type { Metadata } from "next";
import { CartProvider } from "@/components/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thebakeandbeans.com"),
  title:
    "The Bake & Beans — By Ranjana Tudu | Homemade Bakery & Custom Cakes",
  description:
    "A small-batch homemade bakery by Ranjana Tudu offering fresh strawberry glazed cheesecakes, dark cocoa fudge layer cakes, flaky butter croissants, sea-salt chocolate chunk cookies, and giftable bakery boxes made to order. Eggless options available.",
  keywords: [
    "homemade bakery",
    "The Bake & Beans",
    "Ranjana Tudu",
    "strawberry glaze cheesecake",
    "eggless cheesecake",
    "homemade chocolate fudge cake",
    "custom celebration cakes",
    "home baker near me",
    "bakery gift box",
    "small-batch pastries",
    "eggless homemade cakes",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: "The Bake & Beans — Homemade Bakery by Ranjana Tudu",
    description:
      "Small-batch strawberry cheesecakes, dark cocoa layer cakes, flaky butter croissants, sea-salt chunk cookies, and ribboned gift boxes baked fresh from our home kitchen. No premixes, no artificial colors.",
    siteName: "The Bake & Beans",
    images: [
      {
        url: "/images/hero-cheesecake.jpg",
        width: 1024,
        height: 1024,
        alt: "Homemade Strawberry Glaze Cheesecake by The Bake & Beans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Bake & Beans — Homemade Bakery by Ranjana Tudu",
    description:
      "Fresh homemade strawberry glazed cheesecakes, cocoa fudge cakes, butter croissants, cookies, and custom cake gift boxes made to order.",
    images: ["/images/hero-cheesecake.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/logo-main.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ivory text-ink font-sans selection:bg-rose-tint selection:text-ink overflow-x-clip">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
