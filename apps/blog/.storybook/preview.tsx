import type { Decorator, Preview } from "@storybook/react-vite"
import { mswLoader } from "msw-storybook-addon/csf3"
import { defaultHandlers } from "../src/mocks/handlers"
import { Providers } from "./Providers"
import "../src/styles/app.css"

const withProviders: Decorator = (Story, { globals }) => (
  <Providers dark={globals.theme === "dark"}>
    <Story />
  </Providers>
)

const preview: Preview = {
  decorators: [withProviders],
  loaders: [mswLoader()],
  beforeEach: ({ msw }) => {
    msw.use(...defaultHandlers)
  },
  initialGlobals: { theme: "light" },
  globalTypes: {
    theme: {
      description: "昼夜",
      toolbar: { icon: "contrast", items: ["light", "dark"], dynamicTitle: true },
    },
  },
  parameters: { layout: "fullscreen", backgrounds: { disabled: true } },
}

export default preview
