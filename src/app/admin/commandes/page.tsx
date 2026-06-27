"use client";

import { useState, useEffect, useCallback } from "react";
import { CheckCircle2, Trash2, Phone, MapPin, Package } from "lucide-react";
import { formatDZD } from "@/lib/delivery";

type OrderItem = {
  id: string;
  name: string;
  price: number;
  weightKg: number;
  color: string;
  quantity: number;
};

type Order = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  wilayaName: string;
  baladiyaName: string;
  address: string;
  notes: string;
  status: "pending" | "confirmed" | "deleted";
  totalWeight: number;
  deliveryFee: number;
  productsTotal: number;
  totalPrice: number;
  items: OrderItem[];
  createdAt: string;
};

const STATUS_FILTERS = [
  { value: "", label: "الكل" },
  { value: "pending", label: "قيد الانتظار" },
  { value: "confirmed", label: "مؤكدة" },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [actioningId, setActioningId] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = filter ? `?status=${filter}` : "";
      const res = await fetch(`/api/orders${params}`);
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- جلب بيانات عند تركيب الصفحة أو تغيّر الفلتر
    fetchOrders();
  }, [fetchOrders]);

  const handleConfirm = async (id: string) => {
    setActioningId(id);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "confirmed" }),
      });
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === id ? { ...o, status: "confirmed" } : o))
        );
      }
    } finally {
      setActioningId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setActioningId(id);
    try {
      const res = await fetch(`/api/orders/${id}`, { method: "DELETE" });
      if (res.ok) {
        setOrders((prev) => prev.filter((o) => o.id !== id));
      }
    } finally {
      setActioningId(null);
    }
  };

  return (
    <div>
      <h1 className="font-display italic text-3xl mb-6">الطلبيات</h1>

      <div className="flex items-center gap-2 mb-8">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
              filter === f.value
                ? "bg-[#C9A876] text-[#1A1815]"
                : "bg-[#1A1815] text-white/60 hover:bg-white/10 border border-white/5"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-white/40">جارٍ التحميل...</p>
      ) : orders.length === 0 ? (
        <div className="bg-[#1A1815] rounded-2xl p-10 text-center text-white/40 border border-white/5">
          لا توجد طلبيات حالياً
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-[#1A1815] rounded-2xl border border-white/5 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-bold text-lg">
                    {order.firstName} {order.lastName}
                  </h3>
                  <div className="flex items-center gap-4 mt-1.5 text-sm text-white/50">
                    <span className="flex items-center gap-1.5" dir="ltr">
                      <Phone size={13} />
                      {order.phone}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} />
                      {order.baladiyaName}، {order.wilayaName}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                    order.status === "confirmed"
                      ? "bg-green-950/50 text-green-300"
                      : "bg-amber-950/50 text-amber-300"
                  }`}
                >
                  {order.status === "confirmed" ? "مؤكدة" : "قيد الانتظار"}
                </span>
              </div>

              <div className="bg-[#0F0E0C] rounded-xl p-4 space-y-2 mb-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-white/70">
                      <Package size={13} className="text-[#C9A876]" />
                      {item.name} {item.color && `(${item.color})`} × {item.quantity}
                    </span>
                    <span className="font-bold">{formatDZD(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {order.address && (
                <p className="text-sm text-white/50 mb-2">العنوان: {order.address}</p>
              )}
              {order.notes && (
                <p className="text-sm text-white/50 mb-2">ملاحظات: {order.notes}</p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-white/5">
                <div className="flex items-center gap-5 text-sm text-white/60">
                  <span>الوزن: {order.totalWeight.toFixed(1)} كغ</span>
                  <span>التوصيل: {formatDZD(order.deliveryFee)}</span>
                  <span className="font-bold text-white">
                    المجموع: {formatDZD(order.totalPrice)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {order.status !== "confirmed" && (
                    <button
                      onClick={() => handleConfirm(order.id)}
                      disabled={actioningId === order.id}
                      className="flex items-center gap-1.5 bg-green-950/40 hover:bg-green-950/70 text-green-300 px-4 py-2 rounded-lg text-sm disabled:opacity-50"
                    >
                      <CheckCircle2 size={15} />
                      تأكيد
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(order.id)}
                    disabled={actioningId === order.id}
                    className="flex items-center gap-1.5 bg-red-950/40 hover:bg-red-950/70 text-red-300 px-4 py-2 rounded-lg text-sm disabled:opacity-50"
                  >
                    <Trash2 size={15} />
                    حذف
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
