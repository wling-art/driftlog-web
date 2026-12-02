import type { Meta, StoryObj } from "@storybook/react-vite"
import { DesktopArea, DesktopProvider, Folder, Folders, Taskbar, Window, Windows } from "@/components/boring"

const meta = { title: "Boring/Desktop" } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const 窗口: Story = {
  render: () => (
    <div style={{ height: 420 }}>
      <DesktopProvider>
        <DesktopArea>
          <Windows>
            <Window id="demo" name="hello.md" title="你好" rule="// 标题栏、副标题和内容区">
              <p>桌面上的窗口：可以拖标题栏、拖右下角改大小、点 × 收进任务栏。</p>
            </Window>
          </Windows>
        </DesktopArea>
      </DesktopProvider>
    </div>
  ),
}

export const 文件夹和多个窗口: Story = {
  render: () => (
    <div style={{ height: 420 }}>
      <DesktopProvider>
        <DesktopArea>
          <Folders>
            <Folder target="a">关于</Folder>
            <Folder target="b" icon="doc">
              说明
            </Folder>
          </Folders>
          <Windows>
            <Window id="a" name="about.md" title="关于" rule="// 第一个窗口">
              <p>左边的图标点一下，会把对应的窗口叫到最前面。</p>
            </Window>
            <Window id="b" name="readme.md" title="说明" rule="// 第二个窗口">
              <p>关掉的窗口留在任务栏里，换页之前都能再打开。</p>
            </Window>
          </Windows>
        </DesktopArea>
      </DesktopProvider>
    </div>
  ),
}

export const 任务栏: Story = {
  render: () => (
    <div style={{ height: 120, position: "relative", transform: "translateZ(0)" }}>
      <Taskbar
        items={[
          { href: "/", label: "首页", exact: true, icon: "folder" },
          { href: "/posts", label: "文章", icon: "folder" },
          { href: "/notes", label: "手记", icon: "doc" },
        ]}
      />
    </div>
  ),
}
