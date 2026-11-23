import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://prt-bod5.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/certificates", "/photography"],
        disallow: ["/admin", "/admin/*", "/api/admin/*"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
