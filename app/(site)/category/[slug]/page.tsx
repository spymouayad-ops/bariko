import { listCategories, listProducts } from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import { notFound } from "next/navigation";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = (await listCategories()).find((c) => c.slug === slug);
  if (!category) notFound();

  const products = (await listProducts()).filter((p) => p.categoryId === category.id);

  return (
    <section className="max-w-6xl mx-auto px-5 py-14">
      <p className="text-center text-sm tracking-[0.2em] uppercase text-[var(--terracotta)] mb-2">فئة</p>
      <h1 className="font-display text-4xl text-center mb-10">{category.name}</h1>

      {products.length === 0 ? (
        <p className="text-center text-[var(--walnut-soft)] py-10">
          لا توجد منتجات في هذه الفئة حاليًا.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
