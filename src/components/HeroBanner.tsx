import { HERO_PRODUCTS_IMAGE } from "@/lib/site-images";

const BANNER_WIDTH = 1920;
const BANNER_HEIGHT = 281;

export function HeroBanner() {
  return (
    <div className="pp-hero-banner overflow-hidden rounded-2xl">
      <img
        src={HERO_PRODUCTS_IMAGE}
        alt="Punto Pago"
        width={BANNER_WIDTH}
        height={BANNER_HEIGHT}
        decoding="async"
        fetchPriority="high"
        className="block h-auto w-full"
      />
    </div>
  );
}
