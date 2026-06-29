"use client";

import { useEffect, useState } from "react";
import { WILAYAS } from "@/lib/wilayas";
import { Plus, X, Save } from "lucide-react";

type Rate = { wilayaCode: string; pricePerKg: number };

export default function DeliveryRatesPage() {
  const [rates, setRates] = useState<Rate[]>([]);
  const [customBaladiyat, setCustomBaladiyat] = useState<Record<string, string[]>>({});
  const [newBaladiya, setNewBaladiya] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState<string | null>(null);

  async function load() {
    const [r, b] = await Promise.all([
      fetch("/api/delivery-rates").then((res) => res.json()),
      fetch("/api/baladiyat").then((res) => res.json()),
    ]);
    setRates(r);
    setCustomBaladiyat(b);
  }

  useEffect(() => {
    load();
  }, []);

  function rateFor(code: string) {
    return rates.find((r) => r.wilayaCode === code)?.pricePerKg ?? 50;
  }

  async function updateRate(code: string, value: number) {
    setRates((prev) =>
      prev.map((r) => (r.wilayaCode === code ? { ...r, pricePerKg: value } : r))
    );
  }

  async function saveRate(code: string) {
    await fetch("/api/delivery-rates", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wilayaCode: code, pricePerKg: rateFor(code) }),
    });
    setSaved(code);
    setTimeout(() => setSaved(null), 1200);
  }

  async function addBaladiya(code: string) {
    const name = newBaladiya[code]?.trim();
    if (!name) return;
    await fetch("/api/baladiyat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wilayaCode: code, name }),
    });
    setNewBaladiya((prev) => ({ ...prev, [code]: "" }));
    load();
  }

  async function removeBaladiya(code: string, name: string) {
    await fetch("/api/baladiyat", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wilayaCode: code, name }),
    });
    load();
  }

  return (
    <div>
      <h1 className="font-display text-3xl mb-1">أسعار التوصيل</h1>
      <p className="text-[var(--walnut-soft)] mb-6">
        سعر التوصيل بالدينار لكل كيلوغرام، يُحسب تلقائيًا حسب وزن الطلبية والولاية المختارة. يمكنك أيضًا
        إضافة بلديات إضافية لكل ولاية.
      </p>

      <div className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl divide-y divide-[var(--line)] max-h-[70vh] overflow-y-auto">
        {WILAYAS.map((w) => (
          <details key={w.code} className="group">
            <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
              <span className="font-medium">
                {w.code} - {w.name}
              </span>
              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                <input
                  type="number"
                  min={0}
                  value={rateFor(w.code)}
                  onChange={(e) => updateRate(w.code, Number(e.target.value))}
                  className="w-24 bg-white border border-[var(--line)] rounded-lg px-2 py-1.5 text-sm outline-none"
                />
                <span className="text-xs text-[var(--walnut-soft)]">دج / kg</span>
                <button
                  onClick={() => saveRate(w.code)}
                  className="p-2 rounded-lg bg-[var(--sage)] text-white hover:opacity-90"
                  title="حفظ"
                >
                  <Save size={14} />
                </button>
                {saved === w.code && <span className="text-xs text-[var(--sage)]">تم الحفظ</span>}
              </div>
            </summary>
            <div className="px-4 pb-4">
              <p className="text-xs text-[var(--walnut-soft)] mb-2">البلديات:</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {w.baladiyat.map((b) => (
                  <span key={b} className="text-xs bg-[var(--cream)] px-2.5 py-1 rounded-full">
                    {b}
                  </span>
                ))}
                {(customBaladiyat[w.code] || []).map((b) => (
                  <span
                    key={b}
                    className="text-xs bg-[var(--cream)] px-2.5 py-1 rounded-full flex items-center gap-1"
                  >
                    {b}
                    <button onClick={() => removeBaladiya(w.code, b)}>
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newBaladiya[w.code] || ""}
                  onChange={(e) => setNewBaladiya((prev) => ({ ...prev, [w.code]: e.target.value }))}
                  placeholder="إضافة بلدية جديدة"
                  className="flex-1 bg-white border border-[var(--line)] rounded-lg px-3 py-1.5 text-sm outline-none"
                />
                <button
                  onClick={() => addBaladiya(w.code)}
                  className="flex items-center gap-1 bg-[var(--terracotta)] text-white px-3 py-1.5 rounded-lg text-sm"
                >
                  <Plus size={14} /> إضافة
                </button>
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
