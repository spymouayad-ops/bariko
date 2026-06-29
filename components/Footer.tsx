import Link from "next/link";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "./SocialIcons";
import type { Settings } from "@/lib/types";

export default function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="bg-[var(--walnut)] text-[var(--cream)] mt-16">
      <div className="max-w-6xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-display text-2xl mb-3">{settings.siteName}</h3>
          <p className="text-sm text-[var(--cream-deep)] leading-relaxed opacity-80">
            {settings.tagline}
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3 text-[var(--gold)]">تواصل معنا</h4>
          <ul className="text-sm space-y-2 opacity-90">
            <li>{settings.phone}</li>
            <li>{settings.address}</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3 text-[var(--gold)]">تابعنا</h4>
          <div className="flex items-center gap-3">
            <Link href={settings.facebook} target="_blank" className="p-2 rounded-full bg-white/10 hover:bg-[var(--terracotta)] transition-colors focus-ring" aria-label="فيسبوك">
              <FacebookIcon size={18} />
            </Link>
            <Link href={settings.instagram} target="_blank" className="p-2 rounded-full bg-white/10 hover:bg-[var(--terracotta)] transition-colors focus-ring" aria-label="انستغرام">
              <InstagramIcon size={18} />
            </Link>
            <Link href={settings.tiktok} target="_blank" className="p-2 rounded-full bg-white/10 hover:bg-[var(--terracotta)] transition-colors focus-ring" aria-label="تيك توك">
              <TikTokIcon size={18} />
            </Link>
            <Link href={settings.whatsapp} target="_blank" className="p-2 rounded-full bg-white/10 hover:bg-[var(--terracotta)] transition-colors focus-ring" aria-label="واتساب">
              <WhatsAppIcon size={18} />
            </Link>
          </div>
        </div>
      </div>
      <div className="divider-rule opacity-20" />
      <p className="text-center text-xs opacity-60 py-4">
        © {new Date().getFullYear()} {settings.siteName} - جميع الحقوق محفوظة
      </p>
    </footer>
  );
}
