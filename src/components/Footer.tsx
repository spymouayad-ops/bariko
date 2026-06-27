import Link from "next/link";
import { Facebook, Instagram, Phone, MapPin } from "lucide-react";

type Settings = {
  siteName: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  whatsappNumber: string;
  phoneNumber: string;
  address: string;
};

// TikTok icon not in lucide-react by default — small inline SVG
function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.6 5.82a4.28 4.28 0 0 1-3.07-1.3 4.28 4.28 0 0 1-1.26-2.92h-3.4v14.04c0 1.4-1.14 2.54-2.54 2.54a2.54 2.54 0 0 1 0-5.08c.23 0 .46.03.67.09v-3.46a5.91 5.91 0 0 0-.67-.04 6.01 6.01 0 0 0 0 12.02c3.32 0 6.01-2.69 6.01-6.01V9.4a7.65 7.65 0 0 0 4.26 1.3V7.3c-.01 0 0 0 0 0a4.28 4.28 0 0 1-3-1.48z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.94.56 3.75 1.5 5.27L2 22l4.96-1.6a9.83 9.83 0 0 0 5.08 1.4h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.06h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1 1 1.02-3.02-.2-.31a8.15 8.15 0 0 1-1.27-4.37c0-4.53 3.69-8.22 8.23-8.22 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23v-.22zm4.51-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.15.16-.29.18-.54.06-.25-.12-1.04-.39-1.99-1.23-.74-.65-1.23-1.46-1.38-1.71-.14-.25-.02-.38.11-.5.12-.12.27-.31.41-.46.14-.16.18-.27.27-.45.09-.18.04-.34-.04-.46-.09-.12-.6-1.44-.82-1.97-.22-.53-.44-.46-.6-.46-.16-.01-.34-.01-.52-.01-.18 0-.46.07-.71.32-.25.25-.96.94-.96 2.29s.99 2.65 1.13 2.84c.14.18 1.92 2.93 4.65 4 2.73 1.07 2.73.71 3.23.67.5-.04 1.59-.65 1.82-1.28.22-.62.22-1.16.16-1.27-.06-.12-.25-.18-.51-.31z" />
    </svg>
  );
}

export default function Footer({ settings }: { settings: Settings }) {
  const waHref = settings.whatsappNumber
    ? `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}`
    : null;

  const socials = [
    { href: settings.facebookUrl, icon: <Facebook size={18} />, label: "فيسبوك" },
    { href: settings.instagramUrl, icon: <Instagram size={18} />, label: "إنستغرام" },
    { href: settings.tiktokUrl, icon: <TikTokIcon />, label: "تيك توك" },
    { href: waHref, icon: <WhatsAppIcon />, label: "واتساب" },
  ].filter((s) => !!s.href);

  return (
    <footer id="contact" className="mt-24 bg-bariko-black text-bariko-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="font-display italic text-3xl mb-3">
              {settings.siteName}
            </h3>
            <p className="text-bariko-white/60 leading-7 max-w-sm">
              تشكيلة أثاث عصرية دافئة، مصمَّمة لتمنح منزلك هوية مميزة تدوم.
            </p>
          </div>

          <div>
            <h4 className="font-ar font-bold mb-4 text-bariko-wood">
              تواصل معنا
            </h4>
            <ul className="space-y-3 text-bariko-white/80">
              {settings.phoneNumber && (
                <li className="flex items-center gap-2.5">
                  <Phone size={16} className="text-bariko-wood shrink-0" />
                  <a href={`tel:${settings.phoneNumber}`} dir="ltr" className="hover:text-bariko-white">
                    {settings.phoneNumber}
                  </a>
                </li>
              )}
              {settings.address && (
                <li className="flex items-center gap-2.5">
                  <MapPin size={16} className="text-bariko-wood shrink-0" />
                  <span>{settings.address}</span>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-ar font-bold mb-4 text-bariko-wood">
              تابعنا
            </h4>
            <div className="flex items-center gap-3">
              {socials.length === 0 && (
                <span className="text-bariko-white/40 text-sm">
                  لا توجد روابط اجتماعية بعد
                </span>
              )}
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-bariko-white/15 hover:bg-bariko-wood hover:border-bariko-wood hover:text-bariko-black transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-bariko-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-bariko-white/40">
          <span>© {new Date().getFullYear()} {settings.siteName} — جميع الحقوق محفوظة</span>
          <Link href="/admin" className="hover:text-bariko-white/70 transition-colors">
            لوحة التحكم
          </Link>
        </div>
      </div>
    </footer>
  );
}
