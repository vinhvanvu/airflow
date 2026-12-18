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

import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { addons } from "storybook/manager-api";

import { darkTheme, lightTheme } from "./theme";

const themeFor = (colorMode: unknown) => (colorMode === "dark" ? darkTheme : lightTheme);

addons.setConfig({
  theme: themeFor(globalThis.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
});

// The toolbar's color mode drives Storybook's own frame as well as the stories.
addons.register("flo/color-mode", (api) => {
  const apply = ({ globals }: { globals: Record<string, unknown> }) => {
    api.setOptions({ theme: themeFor(globals.colorMode) });
  };

  api.on(SET_GLOBALS, apply);
  api.on(GLOBALS_UPDATED, apply);
});
