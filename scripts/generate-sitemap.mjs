import { writeFileSync } from "node:fs";

const canonical = "https://abed.page";
const urls = [
  { loc: `${canonical}/`, priority: "1.0", changefreq: "daily" },
  { loc: `${canonical}/about`, priority: "0.8", changefreq: "monthly" },
  { loc: `${canonical}/projects`, priority: "0.9", changefreq: "weekly" },
  { loc: `${canonical}/research`, priority: "0.9", changefreq: "monthly" },
  { loc: `${canonical}/achievements`, priority: "0.8", changefreq: "monthly" },
  { loc: `${canonical}/contact`, priority: "0.7", changefreq: "yearly" },
  { loc: `${canonical}/name-variants`, priority: "0.5", changefreq: "yearly" },
  { loc: `${canonical}/cv.html`, priority: "0.8", changefreq: "monthly" },
  { loc: `${canonical}/llms.txt`, priority: "0.5", changefreq: "weekly" }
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
