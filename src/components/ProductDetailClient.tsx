"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ShoppingBag, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatDZD } from "@/lib/delivery";

type MediaItem = { type: "image" | "video"; url: string };
type ColorOption = { name: string; hex: string };

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  weightKg: number;
  media: string;
  colors: string;
  inStock: boolean;
  category: { name: string; slug: string };
};

export default function ProductDetailClient({ product }: { product: Product }) {
  const media: MediaItem[] = JSON.parse(product.media || "[]");
  const colors: ColorOption[] = JSON.parse(product.colors || "[]");

  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(colors[0]?.name || "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addItem } = useCart();
  const router = useRouter();

  const activeMedia = media[activeMediaIdx];
  const firstImage = media.find((m) => m.type === "image")?.url || "";

  const handleAddToCart = () => {
    addItem(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        weightKg: product.weightKg,
        color: selectedColor,
        image: firstImage,
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8 py-10 md:py-16">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-bariko-cream">
            {activeMedia ? (
              activeMedia.type === "video" ? (
                <video
                  src={activeMedia.url}
                  controls
                  className="w-full h-full object-cover"
                />
              ) : (
                <Image
                  src={activeMedia.url}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              )
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-display italic text-2xl text-bariko-wood-deep/40">
                  Bariko
                </span>
              </div>
            )}
          </div>

          {media.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
              {media.map((m, i) => (
                <button
                  key={i}
                  onClick={() => setActiveMediaIdx(i)}
                  className={`relative w-20 h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-colors ${
                    i === activeMediaIdx ? "border-bariko-wood-deep" : "border-transparent"
                  }`}
                >
                  {m.type === "video" ? (
                    <video src={m.url} className="w-full h-full object-cover" muted />
                  ) : (
                    <Image src={m.url} alt="" fill className="object-cover" sizes="80px" />
                  )}
                  {m.type === "video" && (
                    <span className="absolute inset-0 flex items-center justify-center bg-bariko-black/30 text-bariko-white text-xs">
                      ▶
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <span className="text-sm font-ar text-bariko-wood-deep">
            {product.category.name}
          </span>
          <h1 className="font-display italic text-3xl md:text-4xl mt-2 text-bariko-black leading-tight">
            {product.name}
          </h1>
          <div className="flex items-baseline gap-3 mt-5">
            <span className="text-2xl font-bold text-bariko-black">
              {formatDZD(product.price)}
            </span>
            {!product.inStock && (
              <span className="text-sm text-red-600 font-bold">غير متوفر حالياً</span>
            )}
          </div>

          <p className="text-bariko-black-soft leading-8 mt-6 whitespace-pre-line">
            {product.description}
          </p>

          <div className="text-sm text-bariko-black-soft/70 mt-4">
            الوزن التقريبي: {product.weightKg} كغ (يدخل في حساب سعر التوصيل)
          </div>

          {/* Color picker */}
          {colors.length > 0 && (
            <div className="mt-8">
              <span className="text-sm font-ar font-bold text-bariko-black">
                اللون: <span className="text-bariko-black-soft">{selectedColor}</span>
              </span>
              <div className="flex items-center gap-3 mt-3">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === c.name
                        ? "border-bariko-wood-deep scale-110"
                        : "border-bariko-line"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mt-8">
            <span className="text-sm font-ar font-bold text-bariko-black">الكمية</span>
            <div className="flex items-center gap-3 mt-3 border border-bariko-line rounded-full w-fit px-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 flex items-center justify-center text-lg"
              >
                −
              </button>
              <span className="w-8 text-center font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-9 h-9 flex items-center justify-center text-lg"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-10">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 flex items-center justify-center gap-2 bg-bariko-cream text-bariko-black font-ar font-bold py-4 rounded-full hover:bg-bariko-wood-light transition-colors disabled:opacity-40"
            >
              {added ? <Check size={18} /> : <ShoppingBag size={18} />}
              {added ? "أُضيف للسلة" : "أضف إلى السلة"}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="flex-1 bg-bariko-black text-bariko-white font-ar font-bold py-4 rounded-full hover:bg-bariko-black-soft transition-colors disabled:opacity-40"
            >
              اشترِ الآن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
