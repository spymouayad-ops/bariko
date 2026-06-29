import ProductArt from "./ProductArt";

export default function HeroInteractive({
  heroVideoUrl,
  siteName,
  tagline,
}: {
  heroVideoUrl: string;
  siteName: string;
  tagline: string;
}) {
  return (
    <section className="relative overflow-hidden">
      {heroVideoUrl ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src={heroVideoUrl}
        />
      ) : (
        <div className="absolute inset-0 bg-[var(--cream-deep)] texture-noise" />
      )}
      {heroVideoUrl && <div className="absolute inset-0 bg-[var(--walnut)]/60" />}

      <div className="relative max-w-6xl mx-auto px-5 py-24 md:py-32 grid md:grid-cols-2 gap-10 items-center">
        <div className={heroVideoUrl ? "text-[var(--cream)]" : "text-[var(--walnut)]"}>
          <p className="text-sm tracking-[0.2em] uppercase opacity-70 mb-3">أثاث منزلي · هوية جزائرية</p>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.15] mb-5">
            مرحبًا بك في {siteName}
          </h1>
          <p className={`max-w-md leading-relaxed mb-8 ${heroVideoUrl ? "opacity-90" : "text-[var(--walnut-soft)]"}`}>
            {tagline}
          </p>
          <a
            href="#products"
            className="inline-flex items-center gap-2 bg-[var(--terracotta)] text-white px-6 py-3 rounded-full hover:bg-[var(--terracotta-deep)] transition-colors focus-ring"
          >
            تصفح المنتجات
          </a>
        </div>

        <div className="animate-fade-up hidden md:block">
          <ProductArt imageKey="sofa" color="#6b4226" className="w-full h-64 drop-shadow-xl" />
        </div>
      </div>
    </section>
  );
}
