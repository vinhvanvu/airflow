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

import * as stories from "./button.stories";

const { Group, Playground, Sizes, States, Variants, WithIcons } = composeStories(stories);

it("renders the five variants", async () => {
  await Variants.run();
  expect(screen.getAllByRole("button")).toHaveLength(5);
});

it("renders every variant at every size", async () => {
  await Sizes.run();
  expect(screen.getAllByRole("button").length).toBeGreaterThanOrEqual(5 * 3);
});

it("disables the disabled and loading rows", async () => {
  await States.run();
  const buttons = screen.getAllByRole("button");

  expect(buttons).toHaveLength(15);
  buttons.forEach((button) => expect(button).toBeDisabled());
});

it("renders icon buttons by label", async () => {
  await WithIcons.run();
  expect(screen.getByRole("button", { name: "Trigger" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
});

it("renders the group's buttons", async () => {
  await Group.run();
  expect(screen.getByRole("button", { name: "Expand" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Collapse" })).toBeInTheDocument();
});

it("renders the playground's children", async () => {
  await Playground.run();
  expect(screen.getByRole("button", { name: "Button" })).toBeInTheDocument();
});
