"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import type { Category } from "@/lib/types";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    const c = await fetch("/api/categories").then((r) => r.json());
    setCategories(c);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName.trim() }),
    });
    setNewName("");
    load();
  }

  function startEdit(c: Category) {
    setEditingId(c.id);
    setEditName(c.name);
  }

  async function saveEdit(id: string) {
    await fetch(`/api/categories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName }),
    });
    setEditingId(null);
    load();
  }

  async function handleDelete(id: string) {
    if (!confirm("حذف هذه الفئة؟ لن يتم حذف منتجاتها لكنها ستصبح بلا فئة ظاهرة.")) return;
    await fetch(`/api/categories/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl mb-1">الفئات</h1>
      <p className="text-[var(--walnut-soft)] mb-8">إدارة فئات المنتجات في الموقع</p>

      <form onSubmit={handleAdd} className="flex gap-2 mb-6">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="اسم الفئة الجديدة (مثال: مرايا)"
          className="flex-1 bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 bg-[var(--terracotta)] text-white px-4 py-2.5 rounded-lg hover:bg-[var(--terracotta-deep)] transition-colors"
        >
          <Plus size={16} /> إضافة
        </button>
      </form>

      {loading ? (
        <p className="text-[var(--walnut-soft)]">جاري التحميل...</p>
      ) : (
        <div className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl divide-y divide-[var(--line)]">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center justify-between p-4">
              {editingId === c.id ? (
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1 bg-white border border-[var(--line)] rounded-lg px-3 py-1.5 text-sm outline-none ml-2"
                  autoFocus
                />
              ) : (
                <span className="font-medium">{c.name}</span>
              )}
              <div className="flex items-center gap-1.5">
                {editingId === c.id ? (
                  <>
                    <button onClick={() => saveEdit(c.id)} className="p-2 text-[var(--sage)] hover:bg-[var(--cream)] rounded-lg">
                      <Check size={16} />
                    </button>
                    <button onClick={() => setEditingId(null)} className="p-2 text-[var(--walnut-soft)] hover:bg-[var(--cream)] rounded-lg">
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(c)} className="p-2 text-[var(--sage)] hover:bg-[var(--cream)] rounded-lg">
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => handleDelete(c.id)} className="p-2 text-[var(--terracotta)] hover:bg-[var(--cream)] rounded-lg">
                      <Trash2 size={16} />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
