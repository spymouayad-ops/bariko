"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Package, Tags, CheckCircle2, XCircle, Clock } from "lucide-react";

type Stats = {
  productsCount: number;
  categoriesCount: number;
  confirmedOrders: number;
  deletedOrders: number;
  pendingOrders: number;
  totalOrders: number;
  revenue: number;
};

export default function StatsPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then(setStats);
  }, []);

  if (!stats) return <p className="text-[var(--walnut-soft)]">جاري التحميل...</p>;

  const chartData = [
    { name: "قيد الانتظار", value: stats.pendingOrders, color: "#c9a26a" },
    { name: "مؤكدة", value: stats.confirmedOrders, color: "#6e7b5c" },
    { name: "محذوفة", value: stats.deletedOrders, color: "#b5573a" },
  ];

  const cards = [
    { label: "عدد المنتجات", value: stats.productsCount, icon: Package, color: "var(--gold)" },
    { label: "عدد الفئات", value: stats.categoriesCount, icon: Tags, color: "var(--sage)" },
    { label: "طلبات مؤكدة", value: stats.confirmedOrders, icon: CheckCircle2, color: "var(--sage)" },
    { label: "طلبات محذوفة", value: stats.deletedOrders, icon: XCircle, color: "var(--terracotta)" },
    { label: "بانتظار المعالجة", value: stats.pendingOrders, icon: Clock, color: "var(--gold)" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl mb-1">إحصائيات الموقع</h1>
      <p className="text-[var(--walnut-soft)] mb-8">نظرة سريعة على نشاط متجرك</p>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-5">
              <Icon style={{ color: c.color }} className="mb-2" size={22} />
              <p className="text-2xl font-semibold">{c.value}</p>
              <p className="text-xs text-[var(--walnut-soft)] mt-1">{c.label}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6">
        <h2 className="font-display text-xl mb-4">توزيع حالات الطلبات</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ddd2bb" />
            <XAxis dataKey="name" stroke="#5b4636" fontSize={13} />
            <YAxis stroke="#5b4636" fontSize={13} allowDecimals={false} />
            <Tooltip
              contentStyle={{ borderRadius: 10, border: "1px solid #ddd2bb", fontFamily: "Cairo" }}
            />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
