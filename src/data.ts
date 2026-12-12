export type { Product } from "@/types/interface/catalog.interface";

export const catalogImages = [
  "bluetooth-speaker.png",
  "camera-drone.png",
  "coral-headphones.png",
  "gaming-controller.png",
  "graphics-card.png",
  "keyboard-and-mouse.png",
  "lavender-smartphone.png",
  "mirrorless-camera.png",
  "power-bank.png",
  "pro-laptop.png",
  "smart-speaker.png",
  "smart-television.png",
  "smartwatch.png",
  "wireless-earbuds.png",
  "wireless-headphones.png",
  "xbox-console.png",
];

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(price: number) {
  return usd.format(price);
}

export function categoryLink(id: string) {
  return `/products?category=${encodeURIComponent(id)}`;
}
