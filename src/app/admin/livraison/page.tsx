"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronDown, Check } from "lucide-react";

type Baladiya = { id: string; name: string; pricePerKg: number | null };
type Wilaya = { id: string; name: string; pricePerKg: number; baladiyas: Baladiya[] };

export default function AdminDeliveryPage() {
  const [wilayas, setWilayas] = useState<Wilaya[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const fetchWilayas = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/wilayas");
      setWilayas(await res.json());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- جلب بيانات أولي عند تركيب الصفحة
    fetchWilayas();
  }, [fetchWilayas]);

  const flashSaved = (id: string) => {
    setSavedId(id);
    setTimeout(() => setSavedId(null), 1500);
  };

  const updateWilayaPrice = async (wilayaId: string, price: string) => {
    setSavingId(wilayaId);
    try {
      const res = await fetch(`/api/admin/wilayas/${wilayaId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pricePerKg: price }),
      });
      if (res.ok) {
        const updated = await res.json();
        setWilayas((prev) =>
          prev.map((w) => (w.id === wilayaId ? { ...w, pricePerKg: updated.pricePerKg } : w))
        );
        flashSaved(wilayaId);
      }
    } finally {
      setSavingId(null);
    }
  };

  const updateBaladiyaPrice = async (
    wilayaId: string,
    baladiyaId: string,
    price: string
  ) => {
    setSavingId(baladiyaId);
    try {
      const res = await fetch(`/api/admin/wilayas/${wilayaId}/baladiyas/${baladiyaId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pricePerKg: price === "" ? null : price }),
      });
      if (res.ok) {
        const updated = await res.json();
        setWilayas((prev) =>
          prev.map((w) =>
            w.id === wilayaId
              ? {
                  ...w,
                  baladiyas: w.baladiyas.map((b) =>
                    b.id === baladiyaId ? { ...b, pricePerKg: updated.pricePerKg } : b
                  ),
                }
              : w
          )
        );
        flashSaved(baladiyaId);
      }
    } finally {
      setSavingId(null);
    }
  };

  const filteredWilayas = wilayas.filter((w) =>
    w.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="font-display italic text-3xl mb-3">أسعار التوصيل</h1>
      <p className="text-white/50 text-sm mb-6">
        السعر هو لكل كيلوغرام من وزن الطلبية. يمكنك تخصيص سعر مختلف لبلدية معينة عن سعر الولاية الافتراضي.
      </p>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="ابحث عن ولاية..."
        className="w-full max-w-sm bg-[#1A1815] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876] mb-6"
      />

      {loading ? (
        <p className="text-white/40">جارٍ التحميل...</p>
      ) : (
        <div className="space-y-2">
          {filteredWilayas.map((wilaya) => (
            <div
              key={wilaya.id}
              className="bg-[#1A1815] border border-white/5 rounded-xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4">
                <button
                  onClick={() =>
                    setExpandedId(expandedId === wilaya.id ? null : wilaya.id)
                  }
                  className="flex items-center gap-2 font-bold flex-1 text-start"
                >
                  <ChevronDown
                    size={16}
                    className={`transition-transform text-white/40 ${
                      expandedId === wilaya.id ? "rotate-180" : ""
                    }`}
                  />
                  {wilaya.name}
                  <span className="text-white/30 text-xs font-normal">
                    ({wilaya.baladiyas.length} بلدية)
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  {savedId === wilaya.id && <Check size={15} className="text-green-400" />}
                  <input
                    type="number"
                    defaultValue={wilaya.pricePerKg}
                    min="0"
                    onBlur={(e) => {
                      if (e.target.value !== String(wilaya.pricePerKg)) {
                        updateWilayaPrice(wilaya.id, e.target.value);
                      }
                    }}
                    disabled={savingId === wilaya.id}
                    className="w-24 bg-[#0F0E0C] border border-white/10 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-[#C9A876] text-center"
                  />
                  <span className="text-xs text-white/40">دج/كغ</span>
                </div>
              </div>

              {expandedId === wilaya.id && (
                <div className="border-t border-white/5 px-5 py-4 bg-[#0F0E0C]/40 space-y-2 max-h-80 overflow-y-auto">
                  <p className="text-xs text-white/40 mb-3">
                    اتركه فارغاً لاستخدام سعر الولاية الافتراضي ({wilaya.pricePerKg} دج/كغ)
                  </p>
                  {wilaya.baladiyas.map((b) => (
                    <div key={b.id} className="flex items-center justify-between py-1.5">
                      <span className="text-sm text-white/70">{b.name}</span>
                      <div className="flex items-center gap-2">
                        {savedId === b.id && <Check size={13} className="text-green-400" />}
                        <input
                          type="number"
                          defaultValue={b.pricePerKg ?? ""}
                          placeholder={String(wilaya.pricePerKg)}
                          min="0"
                          onBlur={(e) => {
                            const current = b.pricePerKg === null ? "" : String(b.pricePerKg);
                            if (e.target.value !== current) {
                              updateBaladiyaPrice(wilaya.id, b.id, e.target.value);
                            }
                          }}
                          disabled={savingId === b.id}
                          className="w-20 bg-[#1A1815] border border-white/10 rounded-lg px-2.5 py-1 text-xs outline-none focus:border-[#C9A876] text-center"
                        />
                        <span className="text-xs text-white/30">دج/كغ</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
