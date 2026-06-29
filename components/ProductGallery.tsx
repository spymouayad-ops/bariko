"use client";

import { useState } from "react";
import ProductArt from "./ProductArt";

export default function ProductGallery({
  images,
  videoUrl,
  imageKey,
  color,
  name,
}: {
  images: string[];
  videoUrl?: string;
  imageKey: string;
  color?: string;
  name: string;
}) {
  const items: { type: "image" | "video"; src: string }[] = [
    ...images.map((src) => ({ type: "image" as const, src })),
    ...(videoUrl ? [{ type: "video" as const, src: videoUrl }] : []),
  ];
  const [active, setActive] = useState(0);

  if (items.length === 0) {
    return (
      <div className="bg-[var(--cream-deep)] rounded-3xl p-10 texture-noise md:sticky md:top-24">
        <ProductArt imageKey={imageKey} color={color} className="w-full h-72" />
      </div>
    );
  }

  const current = items[active];

  return (
    <div className="md:sticky md:top-24">
      <div className="bg-[var(--cream-deep)] rounded-3xl overflow-hidden aspect-square flex items-center justify-center">
        {current.type === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={current.src} alt={name} className="w-full h-full object-cover" />
        ) : (
          <video src={current.src} controls className="w-full h-full object-cover" />
        )}
      </div>
      {items.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-thin pb-1">
          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 ${
                i === active ? "border-[var(--terracotta)]" : "border-transparent"
              }`}
            >
              {item.type === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.src} alt="" className="w-full h-full object-cover" />
              ) : (
                <video src={item.src} className="w-full h-full object-cover" muted />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
