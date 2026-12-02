import type { Meta, StoryObj } from "@storybook/react-vite"
import { delay, http, HttpResponse } from "msw"
import { Comments } from "@/components/comments"
import type { Comment } from "@/lib/api"
import { site } from "@/lib/site"
import { commentsHandler } from "../mocks/handlers"

const meta = {
  title: "Boring/评论",
  component: Comments,
  args: { entryId: 1 },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 560, padding: 16 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Comments>
export default meta
type Story = StoryObj<typeof meta>

const base = {
  parentId: null,
  url: null,
  avatar: "",
  createdAt: new Date("2026-11-20T08:00:00+08:00"),
}

const thread: Comment[] = [
  { ...base, id: 1, author: "路过的人", html: "<p>写得很好，收藏了。</p>" },
  { ...base, id: 2, parentId: 1, author: "wling", html: "<p>谢谢！有问题随时说。</p>" },
  { ...base, id: 3, author: "Dreeam", html: "<p>第三条评论，带一点<strong>强调</strong>。</p>" },
]

export const 没有评论: Story = {}

export const 一串评论: Story = {
  beforeEach: ({ msw }) => msw.use(commentsHandler(thread)),
}

export const 加载中: Story = {
  beforeEach: ({ msw }) =>
    msw.use(
      http.get(`${site.api}/comments`, async () => {
        await delay("infinite")
        return HttpResponse.json([])
      }),
    ),
}

export const 加载失败: Story = {
  beforeEach: ({ msw }) =>
    msw.use(http.get(`${site.api}/comments`, () => new HttpResponse("服务器摆烂了", { status: 500 }))),
}
