// robots.txt régénéré au build.
export const dynamic = "force-static";

const BASE = "https://killian-lecrut.com";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
