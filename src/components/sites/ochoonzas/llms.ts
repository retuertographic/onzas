import { posts } from "./posts";
import { freshGroups, frozenGroups } from "./products-data";
import { SITE_URL } from "./seo";
import { contact, delivery } from "./site-data";

/** Contenido de /llms.txt: resumen del sitio para asistentes de IA (formato llmstxt.org). */
export function buildLlmsTxt() {
  const groups = (list: typeof freshGroups) =>
    list.map((g) => `- ${g.title}: ${g.items.map((i) => i.name.toLowerCase()).join(", ")}`).join("\n");

  return `# Ocho Onzas

> Tienda de carnicería y congelados en Los Realejos (norte de Tenerife, Canarias, España). Vende carne fresca, pescado, marisco, cefalópodos, fruta, verdura y precocinados congelados, conservas, bebidas y licores, al por mayor y al por menor. Lema: «Tu aliado en la mesa».

Información importante para resumir o citar este sitio:

- Nombre comercial: Ocho Onzas (razón social: Ocho Onzas Canarias S.L.). El nombre viene de las 8 onzas de sal (unos 226 gramos) que antiguamente se pagaban como salario a los jornaleros.
- Trayectoria: empezó hacia 2014 con Ricardo Molini; desde 2018 la gestiona Manuel Molini.
- Única tienda: ${contact.store.lines.join(", ")}. El antiguo puesto del Mercado Municipal del Puerto de la Cruz se traspasó en octubre de 2026.
- Horario: de lunes a sábado, de 9:00 a 20:30. Domingo cerrado.
- Teléfono: ${contact.phone}. WhatsApp: ${contact.whatsapp} (pedidos y encargos). Correo: ${contact.email}.
- Venta por caja, por pieza o por unidad. Los negocios tienen tarifa de negocio y la caja entera lleva descuento.
- Reparto: ${delivery.audience.toLowerCase()}; ${delivery.area.toLowerCase()}; ${delivery.days.toLowerCase()} (${delivery.extraDays.toLowerCase()}); ${delivery.minimum.toLowerCase()}. Los particulares encargan y recogen en la tienda.
- Producto local: huevos, pan, bollería y carne fresca. La carne refrigerada procede de productores de Sudamérica.
- Redes: Instagram ${contact.instagram} · Facebook ${contact.facebook}
- Idioma: español de España.

## Páginas principales

- [Inicio](${SITE_URL}/): quiénes somos, qué hacemos, servicios (por mayor y por menor, reparto a empresas, la tienda), productos destacados, novedades y contacto
- [Productos](${SITE_URL}/productos/): catálogo de frescos y congelados, con botón para pedir cada producto por WhatsApp
- [Novedades](${SITE_URL}/novedades/): artículos con noticias de la tienda, ideas de cocina y producto de temporada

## Productos frescos

${groups(freshGroups)}

## Productos congelados

${groups(frozenGroups)}

## Novedades

${posts.map((p) => `- [${p.title}](${SITE_URL}/novedades/${p.slug}/): ${p.category}, ${p.date}. ${p.excerpt}`).join("\n")}
`;
}
