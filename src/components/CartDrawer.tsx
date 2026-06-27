"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatDZD } from "@/lib/delivery";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeItem,
    totalWeight,
    totalPrice,
  } = useCart();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-bariko-black/40 animate-fade-up"
        style={{ animationDuration: "0.3s" }}
        onClick={() => setCartOpen(false)}
      />
      <div className="absolute inset-y-0 end-0 w-full max-w-md bg-bariko-white shadow-2xl flex flex-col animate-fade-up" style={{ animationDuration: "0.35s" }}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-bariko-line">
          <h2 className="font-display italic text-2xl">سلة المشتريات</h2>
          <button onClick={() => setCartOpen(false)} aria-label="إغلاق السلة">
            <X size={22} className="text-bariko-black-soft hover:text-bariko-black" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-bariko-cream flex items-center justify-center">
              <span className="text-2xl">🛋️</span>
            </div>
            <p className="text-bariko-black-soft">سلتك فارغة حالياً</p>
            <button
              onClick={() => setCartOpen(false)}
              className="text-sm font-bold text-bariko-wood-deep underline"
            >
              تصفّح المنتجات
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.color}`}
                  className="flex gap-4 pb-5 border-b border-bariko-line last:border-0"
                >
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-bariko-cream shrink-0">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-bariko-wood-deep/40 text-xs">
                        لا توجد صورة
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-ar font-bold text-[15px] leading-tight">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.productId, item.color)}
                        className="text-bariko-black-soft/50 hover:text-red-600 shrink-0"
                        aria-label="حذف من السلة"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    {item.color && (
                      <p className="text-xs text-bariko-black-soft/60 mt-1">
                        اللون: {item.color}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center gap-2 border border-bariko-line rounded-full px-1">
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.color, item.quantity - 1)
                          }
                          className="p-1.5 hover:text-bariko-wood-deep"
                          aria-label="تقليل الكمية"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="text-sm w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.color, item.quantity + 1)
                          }
                          className="p-1.5 hover:text-bariko-wood-deep"
                          aria-label="زيادة الكمية"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="font-bold text-sm">
                        {formatDZD(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-bariko-line px-6 py-5 space-y-3 bg-bariko-cream/40">
              <div className="flex items-center justify-between text-sm text-bariko-black-soft">
                <span>الوزن الكلي للطلبية</span>
                <span className="font-bold">{totalWeight.toFixed(1)} كغ</span>
              </div>
              <div className="flex items-center justify-between text-sm text-bariko-black-soft">
                <span>إجمالي المنتجات</span>
                <span className="font-bold">{formatDZD(totalPrice)}</span>
              </div>
              <p className="text-xs text-bariko-black-soft/60 leading-5">
                سعر التوصيل يُحسب حسب وزن طلبيتك والولاية/البلدية، وسيظهر لك بدقة في صفحة إتمام الطلب.
              </p>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="block w-full text-center bg-bariko-black text-bariko-white py-4 rounded-full font-ar font-bold hover:bg-bariko-black-soft transition-colors"
              >
                إتمام الطلب
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
