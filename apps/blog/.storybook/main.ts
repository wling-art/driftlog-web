import type { StorybookConfig } from "@storybook/react-vite"

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.tsx"],
  addons: ["msw-storybook-addon"],
  staticDirs: ["./public"],
  framework: {
    name: "@storybook/react-vite",
    // 不用 vite.config.ts：它带着 TanStack Start 和 Nitro，Storybook 只要 React 和 Tailwind
    options: { builder: { viteConfigPath: ".storybook/vite.config.ts" } },
  },
  core: { disableTelemetry: true },
}

export default config
