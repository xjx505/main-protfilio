import { writeFileSync } from "node:fs";

const canonical = "https://abed.page";
const urls = [
  { loc: `${canonical}/`, priority: "1.0", changefreq: "daily" },
  { loc: `${canonical}/cv.html`, priority: "0.8", changefreq: "monthly" }
];

const today = new Date().toISOString().slice(0, 10);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>`;

writeFileSync("public/sitemap.xml", xml, "utf8");
console.log("Wrote public/sitemap.xml");
