import type { Metadata } from "next";
import { FinalCTA, PageHero, PricingTable } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Treatment Prices in Salford", description: "Compare prices for lip filler, skin treatments and laser hair removal at Injectox Clinic in Salford before booking.", path: "/pricing" });
export default function PricingPage() { return <><PageHero eyebrow="Transparent pricing" title={<>Every price,<br /><em>before you book.</em></>} copy="Your final price may vary depending on product, treatment area, and what your consultation recommends." index="04" /><section className="inner-section shell"><div className="category-rail"><span>All</span><a href="#filler">Filler</a><a href="#skin">Skin</a><a href="#laser">Laser packages</a><a href="#packages">Packages</a></div><PricingTable /></section><FinalCTA /></>; }
