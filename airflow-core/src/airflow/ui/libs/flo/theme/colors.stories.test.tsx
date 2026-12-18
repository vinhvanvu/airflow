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
import { composeStories } from "@storybook/react-vite";
import { screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { colors } from "./colors";
import * as colorStories from "./colors.stories";

const { Colors } = composeStories(colorStories);

it("renders a scale swatch per shade and the semantic token rows", async () => {
  await Colors.run();
  const shades = Object.values(colors).reduce(
    (sum, scale) => sum + ("value" in scale ? 1 : Object.keys(scale).length),
    0,
  );

  expect(screen.getAllByTestId("scale-swatch")).toHaveLength(shades);
  for (const token of ["brand.solid", "danger.contrast", "success.focusRing", "no_status.emphasized"]) {
    expect(screen.getByTestId(`row-${token}`)).toBeInTheDocument();
  }
});
