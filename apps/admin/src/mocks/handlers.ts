import { http, HttpResponse } from "msw"
import { API_URL, type api } from "@/lib/api"

const url = (path: string) => `${API_URL}${path}`

export type Queue = NonNullable<Awaited<ReturnType<typeof api.admin.queue.get>>["data"]>
export const queueHandler = (queue: Queue) => http.get(url("/admin/queue"), () => HttpResponse.json(queue))

// 每个故事的默认网络行为；需要别的场景在故事的 beforeEach 里用 msw.use 覆盖
export const defaultHandlers = [
  queueHandler({ counts: { active: 0, queued: 0, failed: 0, completed: 0 }, jobs: [] }),
]
