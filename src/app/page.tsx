import { prisma } from "@/lib/prisma";
import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import CategoriesSection from "@/components/CategoriesSection";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getData() {
  const [settings, categories, featuredProducts] = await Promise.all([
    prisma.settings.findUnique({ where: { id: 1 } }),
    prisma.category.findMany({
      orderBy: { order: "asc" },
      include: { _count: { select: { products: true } } },
    }),
    prisma.product.findMany({
      where: { inStock: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
  ]);

  return {
    settings: settings || {
      siteName: "Bariko",
      heroVideoUrl: "",
      facebookUrl: "",
      instagramUrl: "",
      tiktokUrl: "",
      whatsappNumber: "",
      phoneNumber: "",
      address: "",
    },
    categories,
    featuredProducts,
  };
}

export default async function HomePage() {
  const { settings, categories, featuredProducts } = await getData();

  return (
    <SiteShell settings={settings}>
      <Hero siteName={settings.siteName} videoUrl={settings.heroVideoUrl} />

      <CategoriesSection categories={categories} />

      {featuredProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 md:px-8 py-10 md:py-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="font-ar text-bariko-wood-deep text-sm tracking-[0.25em]">
                وصل حديثاً
              </span>
              <h2 className="font-display italic text-3xl md:text-4xl mt-2 text-bariko-black">
                أحدث المنتجات
              </h2>
            </div>
            <Link
              href="/fuyat"
              className="hidden md:inline text-sm font-ar font-bold text-bariko-wood-deep hover:underline"
            >
              عرض الكل ←
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-10 md:hidden">
            <Link
              href="/fuyat"
              className="inline-block text-sm font-ar font-bold text-bariko-wood-deep underline"
            >
              عرض كل المنتجات
            </Link>
          </div>
        </section>
      )}

      {/* قسم القيمة المضافة - دفء وثقة */}
      <section className="bg-bariko-cream py-20 md:py-28 mt-10">
        <div className="mx-auto max-w-5xl px-5 md:px-8 grid md:grid-cols-3 gap-10 text-center">
          <div>
            <div className="text-4xl mb-4">🪵</div>
            <h3 className="font-ar font-bold text-lg mb-2">خامات طبيعية</h3>
            <p className="text-bariko-black-soft text-sm leading-7">
              ننتقي الخشب والخامات بعناية لنضمن جودة ومتانة تدوم لسنوات.
            </p>
          </div>
          <div>
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="font-ar font-bold text-lg mb-2">توصيل لكل الولايات</h3>
            <p className="text-bariko-black-soft text-sm leading-7">
              نوصّل طلبك إلى باب بيتك في جميع ولايات وبلديات الوطن.
            </p>
          </div>
          <div>
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="font-ar font-bold text-lg mb-2">ألوان تناسب ذوقك</h3>
            <p className="text-bariko-black-soft text-sm leading-7">
              تشكيلة ألوان متعددة لكل منتج، اختر ما يناسب ديكور منزلك.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
