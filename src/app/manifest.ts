import type { MetadataRoute } from "next";
import { withBasePath } from "@/lib/basePath";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Oluwasanmi Owoka — Backend Engineer",
    short_name: "S. Owoka",
    description:
      "Backend engineer building core banking and fintech infrastructure in Python, Django, and Node.js.",
    start_url: withBasePath("/"),
    display: "standalone",
    background_color: "#d8dde3",
    theme_color: "#2e3cf0",
    icons: [
      {
        src: withBasePath("/icons/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: withBasePath("/icons/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
