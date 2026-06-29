import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="font-display text-3xl mb-1">إضافة منتج جديد</h1>
      <p className="text-[var(--walnut-soft)] mb-8">عبّئ بيانات المنتج بالتفصيل</p>
      <ProductForm />
    </div>
  );
}
