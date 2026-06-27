"use client";

type HeroProps = {
  siteName: string;
  videoUrl: string;
};

export default function Hero({ siteName, videoUrl }: HeroProps) {
  return (
    <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden bg-bariko-black">
      {videoUrl ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-bariko-black via-bariko-black-soft to-bariko-wood-deep/40" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-bariko-black/90 via-bariko-black/30 to-bariko-black/50" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <span className="font-ar text-bariko-wood text-sm md:text-base tracking-[0.3em] mb-5 animate-fade-up">
          أثاث منزلي عصري
        </span>
        <h1 className="font-display italic text-bariko-white text-5xl md:text-7xl lg:text-8xl leading-[1.05] animate-fade-up" style={{ animationDelay: "0.1s" }}>
          {siteName}
        </h1>
        <p className="font-ar text-bariko-white/80 text-base md:text-lg mt-6 max-w-xl leading-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          تشكيلة متكاملة من الأسرّة، الطاولات، والخزائن — صُممت لتمنح بيتك دفء الخشب الطبيعي وهوية لا تُنسى.
        </p>
        <a
          href="#categories"
          className="mt-9 inline-flex items-center gap-2 bg-bariko-wood text-bariko-black font-ar font-bold px-8 py-4 rounded-full hover:bg-bariko-white transition-colors animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          اكتشف التشكيلة
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-bariko-white/60">
        <div className="w-[1px] h-10 bg-bariko-white/40" />
      </div>
    </section>
  );
}
