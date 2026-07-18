import { catalogue } from "@/data/catalog";

export type OrderStatus = "pending" | "paid" | "fulfilled";

export type Order = {
  checkoutId: string;
  email: string;
  releaseSlug: string;
  trackTitle?: string;
  amountZAR: number;
  status: OrderStatus;
  downloadLinks?: string[];
  createdAt: string;
  fulfilledAt?: string;
};

export function resolvePurchase(releaseSlug: string, trackTitle?: string) {
  const release = catalogue.find((item) => item.slug === releaseSlug);
  if (!release || release.rightsState !== "direct") return null;

  if (!trackTitle || trackTitle === "project") {
    if (!release.projectPriceZAR || !release.projectBlobKey) return null;
    return { release, amount: release.projectPriceZAR, label: `${release.title} - Full project` };
  }

  const track = release.tracks.find((item) => item.title === trackTitle);
  if (!track || !track.fullTrackBlobKey) return null;
  return { release, track, amount: track.priceZAR, label: `${release.title} - ${track.title}` };
}
