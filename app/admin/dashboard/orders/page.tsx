"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Trash2, Clock } from "lucide-react";
import type { Order } from "@/lib/types";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<"all" | "pending" | "confirmed" | "deleted">("pending");
  const [loading, setLoading] = useState(true);

  async function load() {
    const o = await fetch("/api/orders").then((r) => r.json());
    setOrders(o);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(id: string, status: "confirmed" | "deleted") {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  }

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const tabs: { key: typeof filter; label: string }[] = [
    { key: "pending", label: "قيد الانتظار" },
    { key: "confirmed", label: "مؤكدة" },
    { key: "deleted", label: "محذوفة" },
    { key: "all", label: "الكل" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl mb-1">الطلبيات</h1>
      <p className="text-[var(--walnut-soft)] mb-6">إدارة طلبات الزبائن</p>

      <div className="flex gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filter === t.key
                ? "bg-[var(--terracotta)] text-white"
                : "bg-[var(--paper)] border border-[var(--line)] hover:bg-[var(--cream-deep)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-[var(--walnut-soft)]">جاري التحميل...</p>
      ) : filtered.length === 0 ? (
        <p className="text-[var(--walnut-soft)]">لا توجد طلبيات في هذا التصنيف.</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((o) => (
            <div
              key={o.id}
              className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-5 flex flex-col md:flex-row md:items-center gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{o.productName}</h3>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor:
                        o.status === "confirmed" ? "#6e7b5c22" : o.status === "deleted" ? "#b5573a22" : "#c9a26a22",
                      color: o.status === "confirmed" ? "#6e7b5c" : o.status === "deleted" ? "#b5573a" : "#c9a26a",
                    }}
                  >
                    {o.status === "confirmed" ? "مؤكد" : o.status === "deleted" ? "محذوف" : "قيد الانتظار"}
                  </span>
                </div>
                <p className="text-sm text-[var(--walnut-soft)]">
                  {o.firstName} {o.lastName} — {o.phone}
                </p>
                <p className="text-sm text-[var(--walnut-soft)]">
                  {o.wilayaName}، {o.baladiya} — اللون: {o.color} — الكمية: {o.quantity}
                </p>
                <p className="text-sm mt-1">
                  السعر: {o.unitPrice.toLocaleString("ar-DZ")} دج × {o.quantity} + توصيل{" "}
                  {o.deliveryPrice.toLocaleString("ar-DZ")} دج ={" "}
                  <strong className="text-[var(--terracotta)]">{o.total.toLocaleString("ar-DZ")} دج</strong>
                </p>
              </div>
              {o.status === "pending" && (
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => setStatus(o.id, "confirmed")}
                    className="flex items-center gap-1.5 bg-[var(--sage)] text-white px-4 py-2 rounded-full text-sm hover:opacity-90"
                  >
                    <CheckCircle2 size={15} /> تأكيد
                  </button>
                  <button
                    onClick={() => setStatus(o.id, "deleted")}
                    className="flex items-center gap-1.5 bg-[var(--terracotta)] text-white px-4 py-2 rounded-full text-sm hover:opacity-90"
                  >
                    <Trash2 size={15} /> حذف
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
