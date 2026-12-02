import type { Meta, StoryObj } from "@storybook/react-vite"
import { http, HttpResponse } from "msw"
import { AiQueue } from "@/components/ai-queue"
import { API_URL } from "@/lib/api"
import { queueHandler, type Queue } from "../mocks/handlers"

const meta = { title: "后台/AI 队列", component: AiQueue } satisfies Meta<typeof AiQueue>
export default meta
type Story = StoryObj<typeof meta>

const job = (patch: Partial<Queue["jobs"][number]>): Queue["jobs"][number] => ({
  id: "1",
  name: "translate",
  state: "completed",
  entryId: 1,
  lang: "en",
  title: "从零构建 Zsh 环境",
  attempts: 1,
  error: null,
  createdAt: Date.parse("2026-12-02T08:00:00+08:00"),
  finishedAt: Date.parse("2026-12-02T08:01:00+08:00"),
  ...patch,
})

export const 空队列: Story = {}

export const 有任务在跑: Story = {
  beforeEach: ({ msw }) =>
    msw.use(
      queueHandler({
        counts: { active: 1, queued: 1, failed: 0, completed: 1 },
        jobs: [
          job({ id: "3", state: "active", finishedAt: null }),
          job({ id: "2", state: "waiting", lang: "ja", finishedAt: null }),
          job({ id: "1" }),
        ],
      }),
    ),
}

export const 有失败的: Story = {
  beforeEach: ({ msw }) =>
    msw.use(
      queueHandler({
        counts: { active: 0, queued: 0, failed: 1, completed: 0 },
        jobs: [
          job({ id: "9", state: "failed", attempts: 3, error: "模型返回的代码块和原文对不上", lang: "ja" }),
        ],
      }),
      http.post(`${API_URL}/admin/queue/:id/retry`, () => HttpResponse.json({ ok: true })),
    ),
}
