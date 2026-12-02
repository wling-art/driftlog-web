import { Link, createFileRoute, notFound } from "@tanstack/react-router"
import { useSuspenseQuery } from "@tanstack/react-query"
import { z } from "zod"
import { Window } from "@/components/boring"
import { Archive, BackLink, Empty, FolderIntro, SiteShell } from "@/components/site"
import { indexQuery, topicsQuery } from "@/lib/api"
import { listHead } from "@/lib/seo"
import { formatDate } from "@/lib/site"

export const Route = createFileRoute("/notes/")({
  validateSearch: z.object({ topic: z.string().optional() }),
  loaderDeps: ({ search }) => search,
  loader: async ({ context, deps }) => {
    const [, topics] = await Promise.all([
      context.queryClient.ensureQueryData(indexQuery("note", deps)),
      context.queryClient.ensureQueryData(topicsQuery()),
    ])
    if (deps.topic && !topics.some((t) => t.slug === deps.topic)) throw notFound()
  },
  head: ({ matches }) => listHead(matches, "手记", "/notes"),
  component: Notes,
})

function Notes() {
  const q = Route.useSearch()
  const { data } = useSuspenseQuery(indexQuery("note", q))
  const { data: topics } = useSuspenseQuery(topicsQuery())
  const current = topics.find((t) => t.slug === q.topic)

  return (
    <SiteShell
      scene="read"
      crumbs={current ? [{ label: "手记", to: "/notes" }, { label: current.name }] : [{ label: "手记" }]}
      folders={
        <>
          <Link to="/notes" search={{}} className="folder" activeOptions={{ includeSearch: true }}>
            <span>全部</span>
          </Link>
          {topics.map((t) => (
            <Link
              key={t.id}
              to="/notes"
              search={{ topic: t.slug }}
              className="folder"
              title={t.introduce || t.name}
              activeOptions={{ includeSearch: true }}
            >
              <span>{t.name}</span>
            </Link>
          ))}
        </>
      }
    >
      <Window
        id="notes"
        name={current ? `notes/${current.slug}/` : "notes/"}
        title={current?.name ?? "手记"}
        rule={`// ${current ? "专栏" : "不成文的碎碎念"} · 共 ${data.length} 篇${current && data[0] ? ` · 最近一篇 ${formatDate(data[0].publishedAt)}` : ""}`}
        lead={current ? <BackLink to="/notes" label="手记" /> : <BackLink to="/" label="首页" />}
      >
        {current && <FolderIntro lead={current.introduce} body={current.description} />}
        {data.length ? (
          <Archive items={current ? data.map((d) => ({ ...d, topic: null })) : data} type="note" />
        ) : (
          <Empty>这里还很无聊，今天也没什么想说的。</Empty>
        )}
      </Window>
    </SiteShell>
  )
}
