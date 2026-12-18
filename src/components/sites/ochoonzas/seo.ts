import type { Metadata } from "next";

export const SITE_URL = "https://ochoonzas.com";
export const SITE_NAME = "Ocho Onzas";

/** Datos de contacto que viajan en las vistas previas al compartir un enlace. */
export const CONTACT_LINE =
  "C. la Zamora, 12, Los Realejos (Tenerife) · Tel. 922 346 145 · WhatsApp 629 52 92 20 · Lunes a sábado, de 9:00 a 20:30";

const DEFAULT_IMAGE = {
  url: "/compartir.jpg",
  width: 1200,
  height: 630,
  alt: "Ocho Onzas, frescos y congelados. C. la Zamora, 12, Los Realejos · Tel. 922 346 145 · WhatsApp 629 52 92 20",
};

interface PageMetaInput {
  title: string;
  description: string;
  /** Ruta absoluta dentro del sitio, p. ej. "/productos/" */
  path: string;
  image?: { url: string; alt: string };
  type?: "website" | "article";
  publishedTime?: string;
}

/** Metadatos completos de una página: título, canonical, Open Graph y Twitter con foto o logotipo y contacto. */
export function pageMetadata({ title, description, path, image, type = "website", publishedTime }: PageMetaInput): Metadata {
  const shareDescription = `${description} ${CONTACT_LINE}.`;
  const images = image ? [{ url: image.url, alt: image.alt }] : [DEFAULT_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: "es_ES",
      title,
      description: shareDescription,
      images,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: shareDescription,
      images: images.map((i) => i.url),
    },
  };
}

/** Ficha del negocio para buscadores (schema.org). */
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ButcherShop",
  name: "Ocho Onzas",
  alternateName: "Ocho Onzas Canarias S.L.",
  description:
    "Carnicería y congelados en Los Realejos: carne fresca, pescado, marisco, fruta, verdura y precocinados congelados, conservas, bebidas y licores. Reparto a empresas por el norte de Tenerife.",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/sites/ochoonzas/brand/logo-gris.png`,
  image: `${SITE_URL}/compartir.jpg`,
  telephone: "+34922346145",
  email: "ochoonzascanarias@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C. la Zamora, 12",
    postalCode: "38419",
    addressLocality: "Los Realejos",
    addressRegion: "Santa Cruz de Tenerife",
    addressCountry: "ES",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:30",
    },
  ],
  sameAs: [
    "https://www.instagram.com/ochoonzascarnesycongelados/",
    "https://www.facebook.com/ochoonzascarnesycongelados",
  ],
};
