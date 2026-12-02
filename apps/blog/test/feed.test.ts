import { expect, mock, test } from "bun:test"

const entries = [
  {
    type: "post",
    slug: "a&b",
    title: "A & <B>",
    html: "<p>x ]]> y</p>",
    excerpt: "e",
    summary: null,
    updatedAt: "2026-01-02T00:00:00.000Z",
    publishedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    type: "note",
    slug: "1",
    title: "手记",
    html: "<p>n</p>",
    excerpt: "n",
    summary: "s",
    updatedAt: "2026-01-03T00:00:00.000Z",
    publishedAt: null,
  },
  {
    type: "page",
    slug: "about",
    title: "关于",
    html: "<p>p</p>",
    excerpt: "p",
    summary: null,
    updatedAt: "2026-01-04T00:00:00.000Z",
    publishedAt: null,
  },
]
const ok = (data: unknown) => Promise.resolve({ data, error: null })

await mock.module("../src/lib/api", () => ({
  api: {
    entries: { feed: { get: () => ok(entries) } },
    site: { get: () => ok({ title: "站名", description: "描述", owner: { name: "作者" } }) },
  },
}))

const { atom, rss, sitemap } = await import("../src/server/feed")
const { site } = await import("../src/lib/site")

test("sitemap 列出固定页面和全部内容，地址转义", async () => {
  const xml = await (await sitemap()).text()
  for (const p of ["/posts", "/notes", "/projects", "/friends", "/thinking", "/says"])
    expect(xml).toContain(`<loc>${site.url}${p}</loc>`)
  expect(xml).toContain(`<loc>${site.url}/posts/a&amp;b</loc>`)
  expect(xml).toContain(`<loc>${site.url}/notes/1</loc>`)
  expect(xml).toContain(`<loc>${site.url}/about</loc>`)
})

test("RSS 不含独立页面，标题转义，正文里的 ]]> 不会提前结束 CDATA", async () => {
  const res = await rss()
  expect(res.headers.get("content-type")).toStartWith("application/rss+xml")
  const xml = await res.text()
  expect(xml).toContain("<title>A &amp; &lt;B&gt;</title>")
  expect(xml).toContain("<![CDATA[<p>x ]]]]><![CDATA[> y</p>]]>")
  expect(xml).not.toContain("关于")
})

test("Atom 的摘要优先用 AI 摘要", async () => {
  const xml = await (await atom()).text()
  expect(xml).toContain("<summary>s</summary>")
  expect(xml).toContain("<summary>e</summary>")
})
