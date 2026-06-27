"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatDZD, calculateDeliveryFee } from "@/lib/delivery";
import { CheckCircle2, ChevronLeft } from "lucide-react";

type Baladiya = { id: string; name: string; pricePerKg: number | null };
type Wilaya = { id: string; name: string; pricePerKg: number; baladiyas: Baladiya[] };

export default function CheckoutClient() {
  const { items, totalWeight, totalPrice, clearCart } = useCart();

  const [wilayas, setWilayas] = useState<Wilaya[]>([]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    wilayaName: "",
    baladiyaName: "",
    address: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch("/api/wilayas")
      .then((r) => r.json())
      .then(setWilayas)
      .catch(() => setWilayas([]));
  }, []);

  const selectedWilaya = useMemo(
    () => wilayas.find((w) => w.name === form.wilayaName),
    [wilayas, form.wilayaName]
  );

  const selectedBaladiya = useMemo(
    () => selectedWilaya?.baladiyas.find((b) => b.name === form.baladiyaName),
    [selectedWilaya, form.baladiyaName]
  );

  const deliveryFee = useMemo(() => {
    if (!selectedWilaya) return 0;
    return calculateDeliveryFee(totalWeight, {
      wilayaPricePerKg: selectedWilaya.pricePerKg,
      baladiyaPricePerKg: selectedBaladiya?.pricePerKg ?? null,
    });
  }, [selectedWilaya, selectedBaladiya, totalWeight]);

  const grandTotal = totalPrice + deliveryFee;

  const handleChange = (field: string, value: string) => {
    setForm((f) => ({
      ...f,
      [field]: value,
      ...(field === "wilayaName" ? { baladiyaName: "" } : {}),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.firstName || !form.lastName || !form.phone || !form.wilayaName || !form.baladiyaName) {
      setError("يرجى تعبئة جميع المعلومات المطلوبة");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({
            productId: i.productId,
            color: i.color,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "حدث خطأ، يرجى المحاولة مجدداً");
        setLoading(false);
        return;
      }

      setSuccess(true);
      clearCart();
    } catch {
      setError("تعذر إرسال الطلب، يرجى التحقق من الاتصال بالإنترنت");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <CheckCircle2 size={56} className="mx-auto text-bariko-wood-deep mb-6" />
        <h1 className="font-display italic text-3xl mb-3">تم استلام طلبك بنجاح!</h1>
        <p className="text-bariko-black-soft leading-7 mb-8">
          شكراً لثقتك بنا. سيتصل بك فريقنا قريباً لتأكيد الطلب وتفاصيل التوصيل.
        </p>
        <Link
          href="/"
          className="inline-block bg-bariko-black text-bariko-white px-8 py-3.5 rounded-full font-ar font-bold hover:bg-bariko-black-soft transition-colors"
        >
          العودة للصفحة الرئيسية
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <p className="text-bariko-black-soft text-lg mb-6">سلتك فارغة حالياً</p>
        <Link
          href="/fuyat"
          className="inline-block bg-bariko-black text-bariko-white px-8 py-3.5 rounded-full font-ar font-bold hover:bg-bariko-black-soft transition-colors"
        >
          تصفّح المنتجات
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 md:px-8 py-10 md:py-16">
      <Link
        href="/fuyat"
        className="inline-flex items-center gap-1 text-sm text-bariko-black-soft hover:text-bariko-black mb-8"
      >
        <ChevronLeft size={16} />
        متابعة التسوّق
      </Link>

      <h1 className="font-display italic text-3xl md:text-4xl mb-10">إتمام الطلب</h1>

      <div className="grid md:grid-cols-[1.3fr_1fr] gap-10 md:gap-14">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-ar font-bold mb-2 block">الاسم</label>
              <input
                value={form.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                className="w-full bg-bariko-cream rounded-xl px-4 py-3.5 outline-none focus:ring-2 focus:ring-bariko-wood-deep"
                placeholder="الاسم"
              />
            </div>
            <div>
              <label className="text-sm font-ar font-bold mb-2 block">اللقب</label>
              <input
                value={form.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                className="w-full bg-bariko-cream rounded-xl px-4 py-3.5 outline-none focus:ring-2 focus:ring-bariko-wood-deep"
                placeholder="اللقب"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-ar font-bold mb-2 block">رقم الهاتف</label>
            <input
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              type="tel"
              dir="ltr"
              className="w-full bg-bariko-cream rounded-xl px-4 py-3.5 outline-none focus:ring-2 focus:ring-bariko-wood-deep text-right"
              placeholder="05XXXXXXXX"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-ar font-bold mb-2 block">الولاية</label>
              <select
                value={form.wilayaName}
                onChange={(e) => handleChange("wilayaName", e.target.value)}
                className="w-full bg-bariko-cream rounded-xl px-4 py-3.5 outline-none focus:ring-2 focus:ring-bariko-wood-deep"
              >
                <option value="">اختر الولاية</option>
                {wilayas.map((w) => (
                  <option key={w.id} value={w.name}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-ar font-bold mb-2 block">البلدية</label>
              <select
                value={form.baladiyaName}
                onChange={(e) => handleChange("baladiyaName", e.target.value)}
                disabled={!selectedWilaya}
                className="w-full bg-bariko-cream rounded-xl px-4 py-3.5 outline-none focus:ring-2 focus:ring-bariko-wood-deep disabled:opacity-50"
              >
                <option value="">اختر البلدية</option>
                {selectedWilaya?.baladiyas.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-ar font-bold mb-2 block">
              العنوان التفصيلي (اختياري)
            </label>
            <input
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className="w-full bg-bariko-cream rounded-xl px-4 py-3.5 outline-none focus:ring-2 focus:ring-bariko-wood-deep"
              placeholder="الحي، الشارع، رقم المنزل..."
            />
          </div>

          <div>
            <label className="text-sm font-ar font-bold mb-2 block">
              ملاحظات إضافية (اختياري)
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              rows={3}
              className="w-full bg-bariko-cream rounded-xl px-4 py-3.5 outline-none focus:ring-2 focus:ring-bariko-wood-deep resize-none"
              placeholder="أي تفاصيل تودّ إضافتها..."
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-bariko-black text-bariko-white font-ar font-bold py-4 rounded-full hover:bg-bariko-black-soft transition-colors disabled:opacity-50"
          >
            {loading ? "جارٍ إرسال الطلب..." : "تأكيد الطلب"}
          </button>
        </form>

        {/* Summary */}
        <div className="bg-bariko-cream/60 rounded-2xl p-6 h-fit space-y-5">
          <h2 className="font-ar font-bold text-lg">ملخص الطلب</h2>

          <div className="space-y-4 max-h-60 overflow-y-auto">
            {items.map((item) => (
              <div key={`${item.productId}-${item.color}`} className="flex gap-3">
                <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-bariko-wood-light shrink-0">
                  {item.image && (
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">{item.name}</p>
                  <p className="text-xs text-bariko-black-soft">
                    {item.color && `${item.color} · `}الكمية: {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-bold shrink-0">
                  {formatDZD(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-bariko-line pt-4 space-y-2.5 text-sm">
            <div className="flex justify-between text-bariko-black-soft">
              <span>إجمالي المنتجات</span>
              <span>{formatDZD(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-bariko-black-soft">
              <span>الوزن الكلي</span>
              <span>{totalWeight.toFixed(1)} كغ</span>
            </div>
            <div className="flex justify-between text-bariko-black-soft">
              <span>سعر التوصيل</span>
              <span>
                {selectedWilaya ? formatDZD(deliveryFee) : "اختر الولاية"}
              </span>
            </div>
            <div className="flex justify-between font-bold text-base pt-2 border-t border-bariko-line">
              <span>المجموع الكلي</span>
              <span>{formatDZD(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
