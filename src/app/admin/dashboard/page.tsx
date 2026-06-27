"use client";

import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Package, CheckCircle2, Clock, Trash2 } from "lucide-react";

type Stats = {
  productsCount: number;
  confirmedOrders: number;
  pendingOrders: number;
  deletedOrders: number;
  dailyStats: { date: string; confirmed: number; pending: number; revenue: number }[];
};

const COLORS = ["#C9A876", "#8B6F47", "#E5DFD3"];

function formatDateAr(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("ar-DZ", { day: "numeric", month: "short" });
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setStats)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-white/40">جارٍ تحميل الإحصائيات...</div>;
  }

  if (!stats) {
    return <div className="text-red-400">تعذر تحميل الإحصائيات</div>;
  }

  const chartData = stats.dailyStats.map((d) => ({
    ...d,
    label: formatDateAr(d.date),
  }));

  const pieData = [
    { name: "مؤكدة", value: stats.confirmedOrders },
    { name: "قيد الانتظار", value: stats.pendingOrders },
    { name: "محذوفة", value: stats.deletedOrders },
  ];

  const cards = [
    {
      label: "عدد المنتجات",
      value: stats.productsCount,
      icon: Package,
      color: "#C9A876",
    },
    {
      label: "الطلبيات المؤكدة",
      value: stats.confirmedOrders,
      icon: CheckCircle2,
      color: "#7BA88A",
    },
    {
      label: "قيد الانتظار",
      value: stats.pendingOrders,
      icon: Clock,
      color: "#D4A24C",
    },
    {
      label: "الطلبيات المحذوفة",
      value: stats.deletedOrders,
      icon: Trash2,
      color: "#C77B6B",
    },
  ];

  return (
    <div>
      <h1 className="font-display italic text-3xl mb-8">نظرة عامة</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.label}
              className="bg-[#1A1815] rounded-2xl p-5 border border-white/5"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${c.color}20` }}
              >
                <Icon size={18} style={{ color: c.color }} />
              </div>
              <p className="text-2xl font-bold">{c.value}</p>
              <p className="text-xs text-white/40 mt-1">{c.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-[2fr_1fr] gap-6">
        <div className="bg-[#1A1815] rounded-2xl p-6 border border-white/5">
          <h2 className="font-bold mb-5 text-sm text-white/70">
            الطلبات خلال آخر 14 يوماً
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorConfirmed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C9A876" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#C9A876" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B6F47" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8B6F47" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="label" stroke="rgba(255,255,255,0.3)" fontSize={11} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0F0E0C",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12,
                  fontSize: 13,
                }}
                labelStyle={{ color: "#EAE6DD" }}
              />
              <Area
                type="monotone"
                dataKey="confirmed"
                name="مؤكدة"
                stroke="#C9A876"
                fill="url(#colorConfirmed)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="pending"
                name="قيد الانتظار"
                stroke="#8B6F47"
                fill="url(#colorPending)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#1A1815] rounded-2xl p-6 border border-white/5">
          <h2 className="font-bold mb-5 text-sm text-white/70">توزيع الطلبيات</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0F0E0C",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12,
                  fontSize: 13,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: COLORS[i] }}
                  />
                  <span className="text-white/60">{d.name}</span>
                </div>
                <span className="font-bold">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
