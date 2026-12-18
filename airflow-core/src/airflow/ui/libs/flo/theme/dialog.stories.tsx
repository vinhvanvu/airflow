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
import { CloseButton, Dialog as ChakraDialog, HStack, Portal } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../button";

const dialogSizes = ["xl", "cover", "full"] as const;

const meta = {
  args: { children: null },
  component: ChakraDialog.Root,
  parameters: {
    docs: {
      description: {
        component:
          "Chakra's Dialog, styled by Flo's `dialog` slot recipe (libs/flo/theme/recipes.ts). Not a Flo component yet: import it from `@chakra-ui/react`. The recipe makes `xl` the default size, pads the body, tints the header with `brand.muted`, separates the footer with a top border, uses `bg` instead of `bg.panel` for the content, and lays the close button out in the header. `full` reaches the viewport edges; `cover` keeps a wider side inset. Don't restyle slots with props; change the recipe instead.",
      },
    },
  },
  title: "Components/Overlay/Dialog",
} satisfies Meta<typeof ChakraDialog.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

const Example = ({ label, ...props }: { readonly label: string } & Partial<ChakraDialog.RootProps>) => (
  <ChakraDialog.Root {...props}>
    <ChakraDialog.Trigger asChild>
      <Button variant="secondary">{label}</Button>
    </ChakraDialog.Trigger>
    <Portal>
      <ChakraDialog.Backdrop />
      <ChakraDialog.Positioner>
        <ChakraDialog.Content>
          <ChakraDialog.Header>
            <ChakraDialog.Title>Dialog title</ChakraDialog.Title>
            <ChakraDialog.CloseTrigger asChild>
              <CloseButton aria-label="Close" size="sm" variant="plain" />
            </ChakraDialog.CloseTrigger>
          </ChakraDialog.Header>
          <ChakraDialog.Body>Dialog body</ChakraDialog.Body>
          <ChakraDialog.Footer>
            <ChakraDialog.ActionTrigger asChild>
              <Button variant="secondary">Cancel</Button>
            </ChakraDialog.ActionTrigger>
            <Button>Save</Button>
          </ChakraDialog.Footer>
        </ChakraDialog.Content>
      </ChakraDialog.Positioner>
    </Portal>
  </ChakraDialog.Root>
);

export const Sizes: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "The sizes the recipe touches. `xl` is the default; `full` drops the side gutter and `cover` keeps a wider inset.",
      },
    },
  },
  render: () => (
    <HStack gap={3}>
      {dialogSizes.map((size) => (
        <Example key={size} label={`Open ${size}`} size={size} />
      ))}
    </HStack>
  ),
};

export const Basic: Story = {
  parameters: {
    docs: { description: { story: "Header with title and close button, body, and a footer with actions." } },
  },
  render: () => <Example label="Open dialog" />,
};
