import { http, HttpResponse } from "msw"
import type { Comment } from "@/lib/api"
import { site } from "@/lib/site"

const url = (path: string) => `${site.api}${path}`

export const commentsHandler = (list: Comment[]) => http.get(url("/comments"), () => HttpResponse.json(list))

// 每个故事的默认网络行为；需要别的场景在故事的 beforeEach 里用 msw.use 覆盖
export const defaultHandlers = [
  // 读者没登录
  http.get(url("/api/auth/get-session"), () => HttpResponse.json(null)),
  commentsHandler([]),
]
