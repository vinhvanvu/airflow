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

import type { PropsWithChildren } from "react";

import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks";

import { FloTheme } from "./FloTheme";
import { darkTheme, lightTheme } from "./theme";

// Storybook doesn't type the globals a docs container can reach.
type DocsGlobals = { store: { userGlobals: { globals: { colorMode?: string } } } };

// Decorators don't wrap docs pages, so the docs page gets the theme and color mode here.
export const ThemedDocsContainer = ({ children, context }: PropsWithChildren<DocsContainerProps>) => {
  const { colorMode } = (context as unknown as DocsGlobals).store.userGlobals.globals;

  return (
    <FloTheme colorMode={colorMode}>
      <DocsContainer context={context} theme={colorMode === "dark" ? darkTheme : lightTheme}>
        {children}
      </DocsContainer>
    </FloTheme>
  );
};
