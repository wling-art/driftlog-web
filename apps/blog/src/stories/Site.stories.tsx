import type { Meta, StoryObj } from "@storybook/react-vite"
import { DesktopArea, DesktopProvider, Window, Windows } from "@/components/boring"
import { Archive, Empty, FolderIntro } from "@/components/site"

const meta = { title: "Boring/列表" } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const inWindow = (name: string, children: React.ReactNode) => (
  <div style={{ height: 520 }}>
    <DesktopProvider>
      <DesktopArea>
        <Windows>
          <Window id="demo" name={name} title="归档" closable={false}>
            {children}
          </Window>
        </Windows>
      </DesktopArea>
    </DesktopProvider>
  </div>
)

const day = (s: string) => new Date(`${s}T08:00:00+08:00`)

export const 文章归档: Story = {
  render: () =>
    inWindow(
      "posts/",
      <Archive
        type="post"
        items={[
          { slug: "zsh", title: "从零构建 Zsh 环境", publishedAt: day("2026-05-02") },
          { slug: "zed", title: "我把 VSCode 删了，换成了 Zed", publishedAt: day("2026-07-02") },
          { slug: "brave", title: "三个月使用 Brave 浏览器", publishedAt: day("2025-11-20") },
        ]}
      />,
    ),
}

export const 手记时间线: Story = {
  render: () =>
    inWindow(
      "notes/",
      <Archive
        type="note"
        items={[
          {
            slug: "22",
            title: "走个面儿",
            publishedAt: day("2026-07-03"),
            mood: "平静",
            weather: "晴",
            topic: "独白",
          },
          { slug: "21", title: "Hello, friend", publishedAt: day("2026-06-04"), topic: "随想" },
        ]}
      />,
    ),
}

export const 空列表: Story = { render: () => inWindow("posts/", <Empty>这里还很无聊，一篇都没有。</Empty>) }

export const 专栏介绍: Story = {
  render: () => inWindow("notes/monologue/", <FolderIntro lead="独白" body="一个人对着屏幕说的话。" />),
}
