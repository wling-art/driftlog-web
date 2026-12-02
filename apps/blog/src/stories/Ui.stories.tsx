import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { Textarea } from "@/components/ui/textarea"

const meta = { title: "Boring/基础件" } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const variants = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "destructive-solid",
  "link",
] as const

export const 按钮: Story = {
  render: () => (
    <div className="grid gap-4 p-6">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-3">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} size={size}>
              {variant}
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
}

export const 徽标: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-6">
      <Badge>default</Badge>
      <Badge variant="secondary">secondary</Badge>
      <Badge variant="destructive">destructive</Badge>
      <Badge variant="outline">outline</Badge>
    </div>
  ),
}

export const 输入框: Story = {
  render: () => (
    <div className="grid max-w-sm gap-3 p-6">
      <Input placeholder="昵称" />
      <Input placeholder="出错的输入框" aria-invalid />
      <Input placeholder="禁用" disabled />
      <Textarea placeholder="说点什么…" />
    </div>
  ),
}

export const 骨架: Story = {
  render: () => (
    <div className="grid max-w-sm gap-2 p-6">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  ),
}
