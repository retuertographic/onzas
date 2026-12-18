import type { Metadata } from "next";
import { localBusinessJsonLd, pageMetadata, SITE_URL } from "@/components/sites/ochoonzas/seo";
import "./globals.css";

// Tipografía corporativa (manual de Ocho Onzas): Helvetica Neue Light; se define en globals.css.

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Ocho Onzas · Tu aliado en la mesa",
    description:
      "Carnicería, congelados, conservas y bebidas en Los Realejos, y reparto a empresas por el norte de Tenerife. Calidad de mercado, precio de barrio y trato de amigos.",
    path: "/",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
