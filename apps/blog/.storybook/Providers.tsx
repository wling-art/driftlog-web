import { useEffect, useState, type ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router"
import { TooltipProvider } from "@/components/ui/tooltip"

// 站内链接要有路由上下文才能渲染；任何路径都落回同一个故事，点链接不会白屏
function Routed({ children }: { children: ReactNode }) {
  const [router] = useState(() => {
    const root = createRootRoute({ component: Outlet })
    const page = { getParentRoute: () => root, component: () => children }
    return createRouter({
      routeTree: root.addChildren([createRoute({ ...page, path: "/" }), createRoute({ ...page, path: "$" })]),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    })
  })
  return <RouterProvider router={router} />
}

export function Providers({ dark, children }: { dark: boolean; children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }))
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light"
  }, [dark])
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Routed>{children}</Routed>
      </TooltipProvider>
    </QueryClientProvider>
  )
}
