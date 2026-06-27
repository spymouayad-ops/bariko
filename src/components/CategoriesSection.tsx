import Link from "next/link";

type Category = {
  id: string;
  name: string;
  slug: string;
  _count?: { products: number };
};

// أيقونات/إيموجي تعبيرية بسيطة حسب اسم الفئة الشائعة، مع رمز افتراضي
const ICONS: Record<string, string> = {
  asrira: "🛏️",
  tawilat: "🪵",
  khazayen: "🚪",
  kanabat: "🛋️",
};

export default function CategoriesSection({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null;

  return (
    <section id="categories" className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
      <div className="text-center mb-14">
        <span className="font-ar text-bariko-wood-deep text-sm tracking-[0.25em]">
          تصفّح حسب الفئة
        </span>
        <h2 className="font-display italic text-4xl md:text-5xl mt-3 text-bariko-black">
          فئاتنا
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/fuyat?category=${cat.slug}`}
            className="group relative aspect-square rounded-3xl bg-gradient-to-br from-bariko-cream to-bariko-wood-light overflow-hidden flex flex-col items-center justify-center gap-3 hover:shadow-lg transition-shadow"
          >
            <div className="absolute inset-0 bg-bariko-black/0 group-hover:bg-bariko-black/5 transition-colors" />
            <span className="text-4xl md:text-5xl transition-transform group-hover:scale-110">
              {ICONS[cat.slug] || "🪑"}
            </span>
            <span className="font-ar font-bold text-bariko-black text-base md:text-lg">
              {cat.name}
            </span>
            {cat._count !== undefined && (
              <span className="text-xs text-bariko-black-soft/60">
                {cat._count.products} منتج
              </span>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
