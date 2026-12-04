import { PORTFOLIO_URL } from "@constants/env";

const configuredSiteUrl = process.env.SITE_URL?.trim();
const previewHost = process.env.VERCEL_ENV === "preview" ? process.env.VERCEL_URL : undefined;
const candidate = previewHost
  ? `https://${previewHost}`
  : process.env.NODE_ENV === "production"
    ? PORTFOLIO_URL
    : configuredSiteUrl || "http://localhost:3000";

let parsedUrl;

try {
  parsedUrl = new URL(candidate);
} catch {
  throw new Error("SITE_URL must be an absolute URL, such as https://your-site.example.com");
}

if (
  !["http:", "https:"].includes(parsedUrl.protocol) ||
  parsedUrl.username ||
  parsedUrl.password ||
  parsedUrl.pathname !== "/" ||
  parsedUrl.search ||
  parsedUrl.hash ||
  (configuredSiteUrl && process.env.NODE_ENV === "production" && parsedUrl.protocol !== "https:")
) {
  throw new Error("SITE_URL must be an HTTPS origin without a path, query, or fragment");
}

export const siteUrl = parsedUrl.origin;
export const isPreviewDeployment = process.env.VERCEL_ENV === "preview";
export const absoluteSiteUrl = (path = "/") => new URL(path, `${siteUrl}/`).toString();
