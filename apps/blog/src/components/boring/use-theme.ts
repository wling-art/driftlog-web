import { useEffect } from "react"
import { create } from "zustand"

// 主题：默认跟随系统，切换后存进 localStorage 并写到 <html data-theme>
type Theme = "light" | "dark"
const KEY = "boring-theme"
const media = () => window.matchMedia("(prefers-color-scheme: dark)")
const isTheme = (v: unknown): v is Theme => v === "light" || v === "dark"

function stored(): Theme | null {
  try {
    const t = localStorage.getItem(KEY)
    return isTheme(t) ? t : null
  } catch {
    return null
  }
}

const resolve = (): Theme => {
  const t = document.documentElement.dataset.theme
  return isTheme(t) ? t : media().matches ? "dark" : "light"
}

// 服务器和水合时是 light，挂载后 sync() 读真实主题
const useThemeStore = create<{ theme: Theme; sync: () => void; toggle: () => void }>((set, get) => ({
  theme: "light",
  sync: () => set({ theme: resolve() }),
  toggle: () => {
    const next: Theme = get().theme === "dark" ? "light" : "dark"
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(KEY, next)
    } catch {}
    set({ theme: next })
  },
}))

export function useTheme() {
  useEffect(() => {
    const saved = stored()
    if (saved) document.documentElement.dataset.theme = saved
    const { sync } = useThemeStore.getState()
    sync()
    const mq = media()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])
  const theme = useThemeStore((s) => s.theme)
  const toggle = useThemeStore((s) => s.toggle)
  return { theme, toggle }
}
