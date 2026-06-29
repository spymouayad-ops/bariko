import { listProducts, listCategories, getSettings } from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import HeroInteractive from "@/components/HeroInteractive";
import Link from "next/link";
import ProductArt from "@/components/ProductArt";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = await listProducts();
  const categories = await listCategories();
  const settings = await getSettings();

  const filtered = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          p.description.toLowerCase().includes(q.toLowerCase())
      )
    : products;

  return (
    <div>
      <HeroInteractive
        heroVideoUrl={settings.heroVideoUrl}
        siteName={settings.siteName}
        tagline={settings.tagline}
      />

      <section className="max-w-6xl mx-auto px-5 py-14">
        <h2 className="font-display text-3xl text-center mb-8">تصفح حسب الفئة</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.slug}`}
              className="group bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-5 flex flex-col items-center gap-3 hover:border-[var(--terracotta)] hover:shadow-md transition-all focus-ring"
            >
              <ProductArt
                imageKey={categoryIcon(c.slug)}
                color="#c9a26a"
                className="w-16 h-14 group-hover:scale-110 transition-transform"
              />
              <span className="text-sm font-medium">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5">
        <div className="divider-rule" />
      </div>

      <section id="products" className="max-w-6xl mx-auto px-5 py-14">
        <h2 className="font-display text-3xl text-center mb-2">
          {q ? `نتائج البحث عن "${q}"` : "منتجاتنا المختارة"}
        </h2>
        <p className="text-center text-[var(--walnut-soft)] mb-10">
          قطع مصمّمة بعناية لتدوم، وتُلائم بيتك الجزائري
        </p>
        {filtered.length === 0 ? (
          <p className="text-center text-[var(--walnut-soft)] py-10">
            لم نجد منتجات مطابقة لبحثك. جرّب كلمة أخرى.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function categoryIcon(slug: string) {
  if (slug.includes("asria")) return "bed";
  if (slug.includes("tawilat")) return "table";
  if (slug.includes("khazain")) return "cabinet";
  if (slug.includes("kanabat")) return "sofa";
  return "chair";
}
