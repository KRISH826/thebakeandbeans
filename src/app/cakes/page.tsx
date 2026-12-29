import type { Metadata } from "next";
import { CakesCatalogClient } from "@/components/CakesCatalogClient";

export const metadata: Metadata = {
  title: "All Cakes & Homemade Bakes | The Bake & Beans by Ranjana Tudu",
  description:
    "Browse homemade cheesecakes, cocoa fudge layer cakes, golden butter croissants, sea-salt dark chunk cookies, strawberry compote, and gift boxes in 1 lb, 2 lb, and 3 lb sizes.",
  alternates: {
    canonical: "/cakes",
  },
};

export default function CakesPage() {
  return <CakesCatalogClient />;
}
