/*!
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import type { StorybookConfig } from "@storybook/react-vite";

// Flo only. Vite's own config (aliases, React compiler) is picked up from vite.config.ts.
const config: StorybookConfig = {
  addons: ["@storybook/addon-docs"],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  features: { menuOnboardingChecklist: false, sidebarOnboardingChecklist: false },
  framework: "@storybook/react-vite",
  // Chakra's package.json points at its hosted Storybook, which Storybook would otherwise add to the sidebar.
  refs: { "@chakra-ui/react": { disable: true } },
  stories: ["../libs/flo/**/*.stories.tsx"],
  storySorts: [{ order: ["Foundations", "Components", ["Actions", "Forms", "Data", "Overlay"]] }],
  // The app's transform-url-src plugin points HTML assets at /static/assets/, where the api-server serves them.
  // A Storybook build keeps its assets in assets/, so the rewrite would leave the preview iframe without JavaScript.
  viteFinal: (viteConfig) => ({
    ...viteConfig,
    plugins: (viteConfig.plugins ?? [])
      .flat()
      .filter((plugin) => !(plugin && "name" in plugin && plugin.name === "transform-url-src")),
  }),
};

export default config;
