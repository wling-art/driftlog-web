import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

const meta = { title: "基础件" } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const

export const 按钮: Story = {
  render: () => (
    <div className="grid gap-4">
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
    <div className="flex flex-wrap gap-3">
      {variants.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
}

export const 表单: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      <div className="grid gap-2">
        <Label htmlFor="name">站名</Label>
        <Input id="name" placeholder="wling の秘密世界" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="bad">出错的输入框</Label>
        <Input id="bad" aria-invalid defaultValue="bad" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="intro">介绍</Label>
        <Textarea id="intro" placeholder="说点什么…" />
      </div>
      <div className="flex items-center gap-2">
        <Switch id="open" defaultChecked />
        <Label htmlFor="open">开放评论</Label>
      </div>
      <Select defaultValue="post">
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="post">文章</SelectItem>
          <SelectItem value="note">手记</SelectItem>
          <SelectItem value="page">页面</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const 卡片和标签页: Story = {
  render: () => (
    <div className="grid max-w-xl gap-4">
      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">待审核</TabsTrigger>
          <TabsTrigger value="approved">已通过</TabsTrigger>
          <TabsTrigger value="all">全部</TabsTrigger>
        </TabsList>
      </Tabs>
      <Card>
        <CardHeader>
          <CardTitle>备份</CardTitle>
          <CardDescription>每天凌晨 4 点自动备份，保留最近 7 份</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </CardContent>
      </Card>
    </div>
  ),
}

export const 表格: Story = {
  render: () => (
    <div className="max-w-xl rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>名称</TableHead>
            <TableHead>大小</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>backup-2026-12-02.tar.gz</TableCell>
            <TableCell className="tabular">6.6 KB</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>backup-2026-12-01.tar.gz</TableCell>
            <TableCell className="tabular">6.4 KB</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
}
