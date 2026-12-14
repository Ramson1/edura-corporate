import { SITE } from "../lib/site";

export default function sitemap() {
  const routes = ["", "/solutions", "/benefits", "/platform", "/demo-apps", "/about", "/demo", "/faq", "/contact", "/privacy", "/terms"];
  return routes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/demo" ? 0.9 : 0.7,
  }));
}
