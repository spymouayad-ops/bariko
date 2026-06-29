import Link from "next/link";
import ProductArt from "./ProductArt";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group block bg-[var(--paper)] rounded-2xl border border-[var(--line)] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus-ring"
    >
      <div className="aspect-[4/3] bg-[var(--cream-deep)] flex items-center justify-center p-6 texture-noise overflow-hidden">
        {product.images?.[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 -m-6"
          />
        ) : (
          <ProductArt
            imageKey={product.imageKey}
            color={product.colors[0]?.hex}
            className="w-full h-full max-h-32 group-hover:scale-105 transition-transform duration-300"
          />
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg leading-tight">{product.name}</h3>
        <p className="text-sm text-[var(--walnut-soft)] mt-1 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-semibold text-[var(--terracotta)]">
            {product.price.toLocaleString("ar-DZ")} دج
          </span>
          <div className="flex gap-1.5">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-4 h-4 rounded-full border border-black/10"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
