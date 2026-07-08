import type { Metadata } from "next";
import "./globals.css";
import { themeToCssVars } from "@/lib/theme";
import { site } from "@/config/site";
import { CartProvider } from "@/components/cart/CartContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Inject the active theme as CSS variables on :root */}
        <style dangerouslySetInnerHTML={{ __html: themeToCssVars() }} />
      </head>
      <body className="paper-grain min-h-screen">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
