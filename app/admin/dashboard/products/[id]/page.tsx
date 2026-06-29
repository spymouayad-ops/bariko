import { getProduct } from "@/lib/db";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl mb-1">تعديل المنتج</h1>
      <p className="text-[var(--walnut-soft)] mb-8">{product.name}</p>
      <ProductForm product={product} />
    </div>
  );
}
