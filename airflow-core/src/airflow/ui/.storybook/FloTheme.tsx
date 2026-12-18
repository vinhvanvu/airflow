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

import type { ReactNode } from "react";

import { Box, ChakraProvider } from "@chakra-ui/react";
import type { Decorator } from "@storybook/react-vite";

import { ColorModeProvider } from "src/context/colorMode/ColorModeProvider";
import { defaultSystem } from "src/theme";

// The app's own system, so stories draw Flo exactly as the UI does.
export const FloTheme = ({
  children,
  colorMode,
}: {
  readonly children: ReactNode;
  readonly colorMode: unknown;
}) => (
  <ChakraProvider value={defaultSystem}>
    <ColorModeProvider forcedTheme={colorMode === "dark" ? "dark" : "light"}>{children}</ColorModeProvider>
  </ChakraProvider>
);

export const FloDecorator: Decorator = (Story, { globals }) => (
  <FloTheme colorMode={(globals as { colorMode?: string }).colorMode}>
    <Box color="fg" p={4}>
      <Story />
    </Box>
  </FloTheme>
);
