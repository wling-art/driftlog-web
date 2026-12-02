import type { Entry } from "./api"
import { entryPath, site, siteOf } from "./site"

/** 列表页 / 独立页的 head：标题、canonical（不带筛选参数，避免重复收录）、OG */
export const listHead = (
  matches: { routeId: string; loaderData?: unknown }[],
  label: string,
  path: string,
) => {
  const s = siteOf(matches)
  const title = `${label} · ${s.title}`
  const url = `${site.url}${path}`
  return {
    meta: [{ title }, { property: "og:title", content: title }, { property: "og:url", content: url }],
    links: [{ rel: "canonical", href: url }],
  }
}

/** 详情页的 head：标题、描述、OG 图、JSON-LD */
type HeadEntry = Pick<
  Entry,
  "type" | "slug" | "title" | "summary" | "excerpt" | "tags" | "publishedAt" | "updatedAt"
>

export function entryHead(e: HeadEntry | undefined, info: { title: string; owner: { name: string } }) {
  if (!e) return {}
  const url = `${site.url}${entryPath(e.type, e.slug)}`
  const description = e.summary ?? e.excerpt
  const image = `${site.url}/og/${e.type}/${e.slug}`
  const ld = {
    "@context": "https://schema.org",
    "@type": e.type === "page" ? "WebPage" : "BlogPosting",
    headline: e.title,
    description,
    datePublished: e.publishedAt,
    dateModified: e.updatedAt,
    author: { "@type": "Person", name: info.owner.name },
    image,
    url,
    keywords: e.tags.join(","),
  }
  return {
    meta: [
      { title: `${e.title} · ${info.title}` },
      { name: "description", content: description },
      { property: "og:type", content: e.type === "page" ? "website" : "article" },
      { property: "og:title", content: e.title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      {
        property: "article:published_time",
        content: e.publishedAt ? new Date(e.publishedAt).toISOString() : undefined,
      },
      { property: "article:modified_time", content: new Date(e.updatedAt).toISOString() },
      ...e.tags.map((t) => ({ property: "article:tag", content: t })),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: e.title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { "script:ld+json": ld },
    ],
    links: [{ rel: "canonical", href: url }],
  }
}
