import { expect, test } from "bun:test"
import { entryHead, listHead } from "../src/lib/seo"
import { site } from "../src/lib/site"

const info = { title: "站名", owner: { name: "作者" } }
type HeadEntry = NonNullable<Parameters<typeof entryHead>[0]>
const entry: HeadEntry = {
  type: "post",
  slug: "hello",
  title: "你好",
  summary: null,
  excerpt: "摘要",
  tags: ["a", "b"],
  publishedAt: new Date("2026-01-02T03:04:05.000Z"),
  updatedAt: new Date("2026-02-03T04:05:06.000Z"),
}

const meta = (head: ReturnType<typeof entryHead>, key: string) =>
  head.meta?.find((m) => ("name" in m && m.name === key) || ("property" in m && m.property === key))

test("详情页 canonical 指向不带参数的正式地址，OG 图按类型和 slug", () => {
  const head = entryHead(entry, info)
  expect(head.links).toEqual([{ rel: "canonical", href: `${site.url}/posts/hello` }])
  expect(meta(head, "og:image")).toMatchObject({ content: `${site.url}/og/post/hello` })
  expect(meta(head, "og:type")).toMatchObject({ content: "article" })
})

test("描述优先用 AI 摘要，没有就用节选", () => {
  expect(meta(entryHead(entry, info), "description")).toMatchObject({ content: "摘要" })
  expect(meta(entryHead({ ...entry, summary: "AI 摘要" }, info), "description")).toMatchObject({
    content: "AI 摘要",
  })
})

test("独立页是 WebPage，文章是 BlogPosting", () => {
  const ld = (e: HeadEntry) => entryHead(e, info).meta?.find((m) => "script:ld+json" in m)
  expect(ld(entry)).toMatchObject({ "script:ld+json": { "@type": "BlogPosting" } })
  expect(ld({ ...entry, type: "page", slug: "about" })).toMatchObject({
    "script:ld+json": { "@type": "WebPage" },
  })
})

test("没有内容时不输出 head", () => {
  expect(entryHead(undefined, info)).toEqual({})
})

test("列表页 canonical 不带筛选参数", () => {
  const head = listHead([{ routeId: "__root__", loaderData: info }], "文章", "/posts")
  expect(head.links).toEqual([{ rel: "canonical", href: `${site.url}/posts` }])
  expect(head.meta[0]).toEqual({ title: "文章 · 站名" })
})
