"use client";

import { ReactNode } from "react";
import { CartProvider } from "@/context/CartContext";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";

type Settings = {
  siteName: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  whatsappNumber: string;
  phoneNumber: string;
  address: string;
};

export default function SiteShell({
  children,
  settings,
}: {
  children: ReactNode;
  settings: Settings;
}) {
  return (
    <CartProvider>
      <Header siteName={settings.siteName} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <CartDrawer />
    </CartProvider>
  );
}
