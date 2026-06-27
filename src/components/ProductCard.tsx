"use client";

import Link from "next/link";
import Image from "next/image";
import { formatDZD } from "@/lib/delivery";

export type ProductCardData = {
  id: string;
  name: string;
  price: number;
  media: string; // JSON string [{type, url}]
  colors: string; // JSON string [{name, hex}]
  inStock: boolean;
};

function getFirstImage(mediaJson: string): string | null {
  try {
    const media = JSON.parse(mediaJson) as { type: string; url: string }[];
    const img = media.find((m) => m.type === "image");
    return img?.url || media[0]?.url || null;
  } catch {
    return null;
  }
}

function getColors(colorsJson: string): { name: string; hex: string }[] {
  try {
    return JSON.parse(colorsJson);
  } catch {
    return [];
  }
}

export default function ProductCard({ product }: { product: ProductCardData }) {
  const image = getFirstImage(product.media);
  const colors = getColors(product.colors);

  return (
    <Link
      href={`/muntaj/${product.id}`}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-bariko-cream">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-bariko-wood-deep/30">
            <span className="font-display italic text-lg">Bariko</span>
          </div>
        )}
        {!product.inStock && (
          <div className="absolute top-3 end-3 bg-bariko-black/85 text-bariko-white text-xs font-bold px-3 py-1.5 rounded-full">
            غير متوفر
          </div>
        )}
      </div>
      <div className="mt-4 px-1">
        <h3 className="font-ar font-bold text-[15px] text-bariko-black leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mt-2">
          <span className="font-bold text-bariko-wood-deep">
            {formatDZD(product.price)}
          </span>
          {colors.length > 0 && (
            <div className="flex items-center gap-1">
              {colors.slice(0, 4).map((c, i) => (
                <span
                  key={i}
                  className="w-3.5 h-3.5 rounded-full border border-bariko-line"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
