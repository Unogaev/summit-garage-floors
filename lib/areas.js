// City landing pages. Add a city here and its ES + EN pages, sitemap entries and links appear automatically.
// "focus" = the service shown first on that city page.
export const AREAS = [
  {
    slug: "miami",
    name: "Miami",
    county: "Miami-Dade",
    focus: "garage",
    es: "Desde casas en Little Havana y Westchester hasta garajes de condos en Brickell, preparamos el concreto para la humedad de Miami y protegemos el piso del sol.",
    en: "From homes in Little Havana and Westchester to condo garages in Brickell, we prep the slab for Miami humidity and protect the finish from the sun.",
  },
  {
    slug: "doral",
    name: "Doral",
    county: "Miami-Dade",
    focus: "commercial",
    es: "Doral concentra bodegas, distribuidoras y showrooms cerca del aeropuerto. Instalamos pisos industriales con líneas de seguridad y trabajamos de noche para no detener la operación.",
    en: "Doral is full of warehouses, distributors and showrooms near the airport. We install industrial floors with safety striping and work overnight so operations keep running.",
  },
  {
    slug: "hialeah",
    name: "Hialeah",
    county: "Miami-Dade",
    focus: "commercial",
    es: "En Hialeah trabajamos tanto garajes de casas familiares como talleres mecánicos y locales industriales que necesitan un piso resistente a aceite y químicos.",
    en: "In Hialeah we coat both family-home garages and auto shops or industrial units that need a floor resistant to oil and chemicals.",
  },
  {
    slug: "kendall",
    name: "Kendall",
    county: "Miami-Dade",
    focus: "garage",
    es: "Kendall tiene muchas casas unifamiliares con garaje de uno o dos carros. Convertimos ese espacio en un área limpia para carros, gimnasio o taller en un solo día.",
    en: "Kendall has many single-family homes with one- or two-car garages. We turn that space into a clean area for cars, a home gym or a workshop in a single day.",
  },
  {
    slug: "coral-gables",
    name: "Coral Gables",
    county: "Miami-Dade",
    focus: "metallic",
    es: "Para las casas de Coral Gables ofrecemos acabados de alto nivel: flakes en tonos arena y piedra para el garaje y epóxico metálico para interiores.",
    en: "For Coral Gables homes we offer high-end finishes: sand and stone flake blends for the garage and metallic epoxy for interiors.",
  },
  {
    slug: "pinecrest",
    name: "Pinecrest",
    county: "Miami-Dade",
    focus: "garage",
    es: "Las casas grandes de Pinecrest suelen tener garajes de tres carros y colecciones de autos. Diseñamos pisos de exhibición con acabado brillante y resistente.",
    en: "Pinecrest estates often have three-car garages and car collections. We design showroom-style garage floors with a durable high-gloss finish.",
  },
  {
    slug: "miami-beach",
    name: "Miami Beach",
    county: "Miami-Dade",
    focus: "metallic",
    es: "Cerca del mar, la sal y la humedad atacan el concreto. Usamos sistemas resistentes a la humedad y acabados metálicos para condos, locales y casas en Miami Beach.",
    en: "Near the ocean, salt and humidity attack concrete. We use moisture-tolerant systems and metallic finishes for condos, shops and homes in Miami Beach.",
  },
  {
    slug: "aventura",
    name: "Aventura",
    county: "Miami-Dade",
    focus: "metallic",
    es: "En Aventura trabajamos interiores de condos, locales comerciales y garajes privados con acabados metálicos y flakes de diseño.",
    en: "In Aventura we work on condo interiors, retail units and private garages with metallic and designer flake finishes.",
  },
  {
    slug: "miami-lakes",
    name: "Miami Lakes",
    county: "Miami-Dade",
    focus: "garage",
    es: "Para las casas de Miami Lakes recomendamos flakes en colores neutros que combinan con cualquier fachada y esconden polvo y marcas de llantas.",
    en: "For Miami Lakes homes we recommend neutral flake blends that suit any exterior and hide dust and tire marks.",
  },
  {
    slug: "homestead",
    name: "Homestead",
    county: "Miami-Dade",
    focus: "garage",
    es: "En Homestead hay garajes grandes, talleres y espacios para equipos y botes. Instalamos sistemas de alta resistencia para trabajo pesado.",
    en: "Homestead has large garages, workshops and space for equipment and boats. We install heavy-duty systems built for real work.",
  },
  {
    slug: "weston",
    name: "Weston",
    county: "Broward",
    focus: "garage",
    es: "Las comunidades de Weston cuidan cada detalle. Hacemos pisos de garaje limpios y elegantes en un día, con mínima molestia para los vecinos.",
    en: "Weston communities care about every detail. We deliver clean, elegant garage floors in one day with minimal disruption to neighbors.",
  },
  {
    slug: "fort-lauderdale",
    name: "Fort Lauderdale",
    county: "Broward",
    focus: "garage",
    es: "En Fort Lauderdale trabajamos casas junto a canales, garajes con humedad y espacios comerciales. Probamos la humedad del concreto antes de cada instalación.",
    en: "In Fort Lauderdale we work on waterfront homes, humid garages and commercial spaces. We test slab moisture before every install.",
  },
];

export function areaBySlug(slug) {
  return AREAS.find((a) => a.slug === slug);
}
