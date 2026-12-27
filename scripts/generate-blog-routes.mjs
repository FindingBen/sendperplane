import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const apiUrl = "https://sendperplane-blog-backend-production.up.railway.app/blogs";
const siteUrl = "https://sendperplane.com";
const distDirectory = path.resolve("dist");
const htmlTemplate = await readFile(path.join(distDirectory, "index.html"), "utf8");

const response = await fetch(apiUrl);
if (!response.ok) {
  throw new Error(`Unable to fetch blog posts for static routes: ${response.status}`);
}

const data = await response.json();
const posts = Array.isArray(data) ? data : data?.blogs ?? data?.posts ?? data?.data ?? [];
if (!Array.isArray(posts)) {
  throw new Error("Blog API returned an unsupported posts format.");
}

const createSlug = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

const toPlainText = (value = "") =>
  String(value)
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();

const getPostTitle = (post) => post.title ?? post.name ?? "Untitled post";
const getPostSlug = (post) => post.slug || createSlug(getPostTitle(post));
const getPostBody = (post) => post.body ?? post.content ?? post.description ?? "";
const getPostExcerpt = (post) =>
  toPlainText(post.excerpt ?? post.summary ?? getPostBody(post)).slice(0, 160);

const addMetadata = (html, { title, description, canonicalPath }) => {
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const metadata = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
  ].join("\n  ");
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace("</head>", `  ${metadata}\n  </head>`);
};

const writeRoute = async (route, html) => {
  const routeDirectory = path.join(distDirectory, route);
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, "index.html"), html);
};

const validPosts = posts.filter((post) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(getPostSlug(post)));
const blogListItems = validPosts
  .map((post) => {
    const slug = getPostSlug(post);
    const title = getPostTitle(post);
    return `<li><h2><a href="/blog/${encodeURIComponent(slug)}">${escapeHtml(title)}</a></h2><p>${escapeHtml(getPostExcerpt(post))}</p></li>`;
  })
  .join("\n");
const blogIndexHtml = addMetadata(htmlTemplate, {
  title: "Sendperplane Blog | SMS Marketing Insights",
  description: "Insights and updates on SMS marketing, customer retention, and growing local businesses.",
  canonicalPath: "/blog",
}).replace(
  '<div id="root"></div>',
  `<div id="root"><main><h1>Sendperplane Blog</h1><ul>${blogListItems}</ul></main></div>`,
);

await writeRoute("blog", blogIndexHtml);
await writeRoute("blogs", blogIndexHtml);

for (const post of validPosts) {
  const title = getPostTitle(post);
  const slug = getPostSlug(post);
  const body = getPostBody(post);
  const description = getPostExcerpt(post);
  const articleHtml = addMetadata(htmlTemplate, {
    title: `${title} | Sendperplane Blog`,
    description,
    canonicalPath: `/blog/${slug}`,
  }).replace(
    '<div id="root"></div>',
    `<div id="root"><main><article><h1>${escapeHtml(title)}</h1><div>${body}</div></article></main></div>`,
  );

  await writeRoute(`blog/${slug}`, articleHtml);
  await writeRoute(`blogs/${slug}`, articleHtml);
}

const sitemapPaths = [
  "/",
  "/privacy-policy",
  "/terms-of-use",
  "/blog",
  ...validPosts.map((post) => `/blog/${getPostSlug(post)}`),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths
  .map((route) => `  <url><loc>${siteUrl}${route.split("/").map(encodeURIComponent).join("/")}</loc></url>`)
  .join("\n")}\n</urlset>\n`;

await writeFile(
  path.join(distDirectory, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
await writeFile(path.join(distDirectory, "sitemap.xml"), sitemap);