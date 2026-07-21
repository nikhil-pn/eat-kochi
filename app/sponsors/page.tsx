import type { Metadata } from "next";
import ComingSoon from "../_shared/coming-soon";

export const metadata: Metadata = {
  title: "sponsors",
  description:
    "ETHKochi 2026 sponsors will be revealed soon. Interested in powering the event? Sponsorship details are on the way.",
};

export default function SponsorsPage() {
  return (
    <ComingSoon
      eyebrow="sponsors"
      title="Sponsors — coming soon."
      blurb="Our sponsors will be revealed soon. Want to help power ETHKochi 2026 and support the builder community in Kerala? Sponsorship details are on the way — check back shortly."
    />
  );
}
