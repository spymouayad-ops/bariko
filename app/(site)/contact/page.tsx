import { getSettings } from "@/lib/db";
import { Phone, MapPin } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";
import Link from "next/link";

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <section className="max-w-3xl mx-auto px-5 py-16 text-center">
      <p className="text-sm tracking-[0.2em] uppercase text-[var(--terracotta)] mb-2">نحن هنا للمساعدة</p>
      <h1 className="font-display text-4xl mb-4">اتصل بنا</h1>
      <p className="text-[var(--walnut-soft)] mb-10 max-w-md mx-auto">
        لأي استفسار حول منتجاتنا أو طلباتك، تواصل معنا عبر الهاتف أو شبكات التواصل الاجتماعي.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <div className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 flex flex-col items-center gap-2">
          <Phone className="text-[var(--terracotta)]" />
          <span className="font-medium">{settings.phone}</span>
        </div>
        <div className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 flex flex-col items-center gap-2">
          <MapPin className="text-[var(--terracotta)]" />
          <span className="font-medium">{settings.address}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <Link href={settings.facebook} target="_blank" className="p-3 rounded-full bg-[var(--paper)] border border-[var(--line)] hover:bg-[var(--terracotta)] hover:text-white transition-colors focus-ring">
          <FacebookIcon size={20} />
        </Link>
        <Link href={settings.instagram} target="_blank" className="p-3 rounded-full bg-[var(--paper)] border border-[var(--line)] hover:bg-[var(--terracotta)] hover:text-white transition-colors focus-ring">
          <InstagramIcon size={20} />
        </Link>
        <Link href={settings.whatsapp} target="_blank" className="p-3 rounded-full bg-[var(--paper)] border border-[var(--line)] hover:bg-[var(--terracotta)] hover:text-white transition-colors focus-ring">
          <WhatsAppIcon size={20} />
        </Link>
      </div>
    </section>
  );
}
