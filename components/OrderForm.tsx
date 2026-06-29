"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { WILAYAS } from "@/lib/wilayas";
import type { Product } from "@/lib/types";
import { CheckCircle2, Loader2 } from "lucide-react";

export default function OrderForm({
  product,
  deliveryRates,
  customBaladiyat,
}: {
  product: Product;
  deliveryRates: { wilayaCode: string; pricePerKg: number }[];
  customBaladiyat: Record<string, string[]>;
}) {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [wilayaCode, setWilayaCode] = useState("");
  const [baladiya, setBaladiya] = useState("");
  const [color, setColor] = useState(product.colors[0]?.name || "");
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const selectedWilaya = WILAYAS.find((w) => w.code === wilayaCode);
  const baladiyatList = useMemo(() => {
    if (!selectedWilaya) return [];
    const extra = customBaladiyat[selectedWilaya.code] || [];
    return [...selectedWilaya.baladiyat, ...extra];
  }, [selectedWilaya, customBaladiyat]);

  const pricePerKg = useMemo(() => {
    if (!wilayaCode) return 0;
    return deliveryRates.find((r) => r.wilayaCode === wilayaCode)?.pricePerKg ?? 50;
  }, [wilayaCode, deliveryRates]);

  const totalWeight = product.weight * quantity;
  const deliveryPrice = Math.round(totalWeight * pricePerKg);
  const subTotal = product.price * quantity;
  const total = subTotal + deliveryPrice;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!firstName || !lastName || !phone || !wilayaCode || !baladiya) {
      setError("يرجى تعبئة جميع الحقول قبل تأكيد الطلب.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          color,
          quantity,
          firstName,
          lastName,
          phone,
          wilayaCode,
          baladiya,
        }),
      });
      if (!res.ok) throw new Error();
      setSuccess(true);
    } catch {
      setError("حدث خطأ أثناء إرسال الطلب. حاول مرة أخرى.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-8 text-center animate-fade-up">
        <CheckCircle2 className="mx-auto mb-3 text-[var(--sage)]" size={42} />
        <h3 className="font-display text-2xl mb-2">تم استلام طلبك بنجاح</h3>
        <p className="text-[var(--walnut-soft)] mb-6">
          سيتصل بك فريقنا قريبًا لتأكيد التفاصيل والتوصيل.
        </p>
        <button
          onClick={() => router.push("/")}
          className="bg-[var(--terracotta)] text-white px-6 py-2.5 rounded-full hover:bg-[var(--terracotta-deep)] transition-colors focus-ring"
        >
          العودة للصفحة الرئيسية
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 space-y-5">
      <h3 className="font-display text-2xl mb-1">إتمام الطلب</h3>

      <div>
        <label className="text-sm font-medium mb-2 block">اختر اللون</label>
        <div className="flex gap-2.5">
          {product.colors.map((c) => (
            <button
              type="button"
              key={c.name}
              onClick={() => setColor(c.name)}
              title={c.name}
              className="w-9 h-9 rounded-lg border-2 transition-transform focus-ring"
              style={{
                backgroundColor: c.hex,
                borderColor: color === c.name ? "var(--terracotta)" : "transparent",
                transform: color === c.name ? "scale(1.1)" : "scale(1)",
              }}
            />
          ))}
        </div>
        <p className="text-xs text-[var(--walnut-soft)] mt-1.5">اللون المختار: {color}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium mb-1.5 block">الاسم</label>
          <input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm focus-ring outline-none"
            placeholder="مثال: أحمد"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">اللقب</label>
          <input
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm focus-ring outline-none"
            placeholder="مثال: بن علي"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">رقم الهاتف</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="tel"
          className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm focus-ring outline-none"
          placeholder="05XX XX XX XX"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium mb-1.5 block">الولاية</label>
          <select
            value={wilayaCode}
            onChange={(e) => {
              setWilayaCode(e.target.value);
              setBaladiya("");
            }}
            className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm focus-ring outline-none"
          >
            <option value="">اختر الولاية</option>
            {WILAYAS.map((w) => (
              <option key={w.code} value={w.code}>
                {w.code} - {w.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">البلدية</label>
          <select
            value={baladiya}
            onChange={(e) => setBaladiya(e.target.value)}
            disabled={!wilayaCode}
            className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm focus-ring outline-none disabled:opacity-50"
          >
            <option value="">اختر البلدية</option>
            {baladiyatList.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">الكمية</label>
        <div className="flex items-center gap-3 w-fit border border-[var(--line)] rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-2 hover:bg-[var(--cream)] focus-ring"
          >
            −
          </button>
          <span className="w-8 text-center text-sm">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-2 hover:bg-[var(--cream)] focus-ring"
          >
            +
          </button>
        </div>
      </div>

      <div className="divider-rule" />

      <div className="space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span className="text-[var(--walnut-soft)]">سعر المنتج</span>
          <span>{subTotal.toLocaleString("ar-DZ")} دج</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--walnut-soft)]">
            التوصيل {wilayaCode ? `(${totalWeight} kg × ${pricePerKg} دج)` : ""}
          </span>
          <span>{wilayaCode ? `${deliveryPrice.toLocaleString("ar-DZ")} دج` : "اختر الولاية"}</span>
        </div>
        <div className="flex justify-between font-semibold text-base pt-2 border-t border-[var(--line)]">
          <span>الإجمالي</span>
          <span className="text-[var(--terracotta)]">{total.toLocaleString("ar-DZ")} دج</span>
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-[var(--terracotta)] text-white py-3 rounded-full hover:bg-[var(--terracotta-deep)] transition-colors disabled:opacity-60 flex items-center justify-center gap-2 focus-ring"
      >
        {submitting && <Loader2 className="animate-spin" size={18} />}
        تأكيد الطلب
      </button>
    </form>
  );
}
