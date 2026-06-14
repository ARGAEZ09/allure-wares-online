import { STORE_DESCRIPTION, STORE_NAME } from "@/lib/contact";

const SITE_URL = "https://lumen.shop";
const DEFAULT_IMAGE = "/og-image.jpg";
const DEFAULT_KEYWORDS = [
  "tienda online Colombia",
  "zapatos premium",
  "ropa premium",
  "lociones",
  "accesorios",
  "compra por WhatsApp",
];

type SeoConfig = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "product";
  keywords?: string[];
  robots?: string;
};

const absoluteUrl = (path = "/") => {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

const absoluteImage = (image = DEFAULT_IMAGE) => {
  if (image.startsWith("http")) return image;
  return absoluteUrl(image);
};

export const seoMeta = ({
  title,
  description = STORE_DESCRIPTION,
  path = "/",
  image = DEFAULT_IMAGE,
  type = "website",
  keywords = DEFAULT_KEYWORDS,
  robots = "index, follow",
}: SeoConfig = {}) => {
  const pageTitle = title ? `${title} | ${STORE_NAME}` : `${STORE_NAME} | Tienda premium online`;
  const canonical = absoluteUrl(path);
  const ogImage = absoluteImage(image);

  return [
    { title: pageTitle },
    { name: "description", content: description },
    { name: "keywords", content: keywords.join(", ") },
    { name: "robots", content: robots },
    { property: "og:site_name", content: STORE_NAME },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: canonical },
    { property: "og:image", content: ogImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: pageTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ];
};

export const canonicalLink = (path = "/") => ({
  rel: "canonical",
  href: absoluteUrl(path),
});
