import "react"

declare module "react" {
  // 允许 style={{ "--i": 1 }} 这样的 CSS 自定义属性
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined
  }
}
