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

import * as checkboxStories from "./checkbox.stories";
import * as dialogStories from "./dialog.stories";
import * as selectStories from "./select.stories";
import * as switchStories from "./switch.stories";
import * as tableStories from "./table.stories";

const checkbox = composeStories(checkboxStories);
const dialog = composeStories(dialogStories);
const select = composeStories(selectStories);
const switches = composeStories(switchStories);
const table = composeStories(tableStories);

it("renders checkboxes", async () => {
  await checkbox.Sizes.run();
  expect(screen.getAllByRole("checkbox", { hidden: true })).toHaveLength(4);
});

it("renders switches", async () => {
  await switches.States.run();
  expect(screen.getAllByRole("checkbox", { hidden: true }).length).toBeGreaterThan(0);
});

it("renders selects", async () => {
  await select.Sizes.run();
  expect(screen.getAllByRole("combobox")).toHaveLength(4);
});

it("renders tables", async () => {
  await table.Sizes.run();
  expect(screen.getAllByRole("table")).toHaveLength(4);
});

it("renders the dialog triggers", async () => {
  await dialog.Sizes.run();
  expect(screen.getByRole("button", { name: "Open cover" })).toBeInTheDocument();
});
