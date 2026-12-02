import { create } from "zustand"

// 亮 / 暗主题：默认跟随系统，切换后存进 localStorage（首帧由 index.html 的内联脚本设置）
type Theme = "light" | "dark"
const current = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light")

export const useTheme = create<{ theme: Theme; toggle: () => void }>((set, get) => ({
  theme: current(),
  toggle: () => {
    const next: Theme = get().theme === "dark" ? "light" : "dark"
    document.documentElement.classList.toggle("dark", next === "dark")
    try {
      localStorage.setItem("admin-theme", next)
    } catch {}
    set({ theme: next })
  },
}))
