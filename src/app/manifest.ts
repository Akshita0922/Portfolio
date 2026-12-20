import type { MetadataRoute } from "next";
import { site } from "@/portfolio";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.role}`,
    short_name: site.name,
    description: site.description,
    start_url: "./",
    display: "standalone",
    background_color: "#0b1114",
    theme_color: "#0d9488",
    icons: [{ src: "icon.png", sizes: "64x64", type: "image/png" }],
  };
}
