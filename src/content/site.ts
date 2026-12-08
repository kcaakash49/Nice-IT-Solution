import { Network, SquareCode } from "lucide-react";
import { paths } from "../router/paths";

// Center of the full Plus Code 7MV5JFH9+HJM for the Tilottama address below.
const mapCoordinates = "27.6289625,83.469046875";

export const business = {
  name: "Nice IT Solution",
  address: "JFH9+HJM, 32903 Shanti Path, Tilottama, Lumbini Province 32903",
  mobile: "+977 9857073266",
  landline: "+977 71561550",
  email: "niceitsolutionpl@gmail.com",
  publicEmail: "info@niceitsolution.com",
  hours: "Sun–Fri, 09:00 AM – 07:00 PM",
  whatsapp: "https://wa.me/9779857073266",
  instagram: "https://instagram.com/niceitsolution",
  facebook: "https://www.facebook.com/profile.php?id=61583205579168",
};

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapCoordinates)}`;

export const divisions = {
  it: {
    path: paths.it,
    label: "IT Services",
    summary: "Web development, hosting, security cameras and IT support.",
    action: "Explore IT Services",
    image: "/hero/studio-it.webp",
    icon: SquareCode,
  },
  ftth: {
    path: paths.ftth,
    label: "FTTH Products & Services",
    summary: "Fiber optic cables, networking equipment and deployment support.",
    action: "Explore FTTH",
    image: "/hero/studio-fiber.webp",
    icon: Network,
  },
};

export type Division = keyof typeof divisions;

export const fiberService = "FTTH Deployment";
export const fiberProcurement = "FTTH Bulk & Project Quotes";

export function contactPath(topic: string) {
  return `${paths.contact}?${new URLSearchParams({ topic })}`;
}

export function fiberCatalogPath(filters: Record<string, string> = {}) {
  return `${paths.services}?${new URLSearchParams({ catalog: "ftth", ...filters })}#products`;
}
