import { Link, createFileRoute, notFound } from "@tanstack/react-router"
import { useSuspenseQuery } from "@tanstack/react-query"
import { z } from "zod"
import { Window } from "@/components/boring"
import { Archive, BackLink, Empty, FolderIntro, SiteShell } from "@/components/site"
import { categoriesQuery, indexQuery } from "@/lib/api"
import { listHead } from "@/lib/site"

const search = z.object({ category: z.string().optional(), tag: z.string().optional() })

export const Route = createFileRoute("/posts/")({
  validateSearch: search,
  loaderDeps: ({ search }) => search,
  loader: async ({ context, deps }) => {
    const [list, categories] = await Promise.all([
      context.queryClient.ensureQueryData(indexQuery("post", deps)),
      context.queryClient.ensureQueryData(categoriesQuery()),
    ])
    // 不存在的分类 / 没有文章的标签返回 404，否则是 200 的空页，会被当成软 404
    if ((deps.category && !categories.some((c) => c.slug === deps.category)) || (deps.tag && !list.length))
      throw notFound()
  },
  head: ({ matches }) => listHead(matches, "文章", "/posts"),
  component: Posts,
})

function Posts() {
  const q = Route.useSearch()
  const { data } = useSuspenseQuery(indexQuery("post", q))
  const { data: categories } = useSuspenseQuery(categoriesQuery())
  const current = categories.find((c) => c.slug === q.category)
  const title = current?.name ?? (q.tag ? `#${q.tag}` : "文章")

  return (
    <SiteShell
      crumbs={
        current || q.tag
          ? [{ label: "文章", to: "/posts" }, { label: current?.name ?? `#${q.tag}` }]
          : [{ label: "文章" }]
      }
      folders={
        <>
          <Link to="/posts" search={{}} className="folder" activeOptions={{ includeSearch: true }}>
            <span>全部</span>
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              to="/posts"
              search={{ category: c.slug }}
              className="folder"
              activeOptions={{ includeSearch: true }}
            >
              <span>{c.name}</span>
            </Link>
          ))}
        </>
      }
    >
      <Window
        id="posts"
        name="posts/"
        title={title}
        rule={`// 共 ${data.length} 篇`}
        lead={q.category || q.tag ? <BackLink to="/posts" label="文章" /> : <BackLink to="/" label="首页" />}
      >
        {current && <FolderIntro body={current.description} />}
        {data.length ? <Archive items={data} type="post" /> : <Empty>这里还很无聊，一篇都没有。</Empty>}
      </Window>
    </SiteShell>
  )
}
