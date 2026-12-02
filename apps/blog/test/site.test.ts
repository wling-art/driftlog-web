import { expect, test } from "bun:test"
import { entryPath, formatDate, graphemes, initialOf, readingMinutes, timeAgo } from "../src/lib/site"

test("前台地址：文章和手记在目录下，页面在根", () => {
  expect(entryPath("post", "hello")).toBe("/posts/hello")
  expect(entryPath("note", "12")).toBe("/notes/12")
  expect(entryPath("page", "about")).toBe("/about")
})

test("阅读时长按 400 字一分钟算，不含标签，至少一分钟", () => {
  expect(readingMinutes("<p>短</p>")).toBe(1)
  expect(readingMinutes(`<p>${"字".repeat(1200)}</p>`)).toBe(3)
})

test("日期按东八区显示", () => {
  expect(formatDate("2025-09-27T16:30:00Z")).toBe("2025-09-28")
  expect(formatDate(null)).toBe("")
})

test("相对时间：刚刚 / 分钟 / 小时 / 昨天 / 本年 / 往年", () => {
  const now = new Date(2026, 5, 15, 12, 0, 0).getTime()
  const ago = (ms: number) => new Date(now - ms)
  expect(timeAgo(ago(10_000), now)).toBe("刚刚")
  expect(timeAgo(ago(5 * 60_000), now)).toBe("5 分钟前")
  expect(timeAgo(ago(3 * 3600_000), now)).toBe("3 小时前")
  expect(timeAgo(new Date(2026, 5, 14, 14, 20), now)).toBe("昨天 14:20")
  expect(timeAgo(new Date(2026, 0, 3), now)).toBe("1月3日")
  expect(timeAgo(new Date(2025, 8, 27), now)).toBe("2025年9月27日")
})

test("头像首字按字形取，emoji 不会被拆开", () => {
  expect(initialOf("  wling")).toBe("W")
  expect(initialOf("👨‍👩‍👧 一家人")).toBe("👨‍👩‍👧")
  expect(initialOf("")).toBe("?")
  expect(graphemes("a🇨🇳b")).toEqual(["a", "🇨🇳", "b"])
})
