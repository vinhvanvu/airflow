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

import { Fragment } from "react";

import { Box, Checkbox as ChakraCheckbox, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const sizes = ["sm", "md", "lg"] as const;

const meta = {
  component: ChakraCheckbox.Root,
  parameters: {
    docs: {
      description: {
        component:
          "Chakra's Checkbox, styled by Flo's `checkbox` slot recipe (libs/flo/theme/recipes.ts). Not a Flo component yet: import it from `@chakra-ui/react`. The recipe makes `sm` the default size and sets the root's color palette to `brand`. Use it for independent on/off choices; for a setting that applies immediately, use Switch.",
      },
    },
  },
  title: "Components/Forms/Checkbox",
} satisfies Meta<typeof ChakraCheckbox.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

const Item = ({ label, ...props }: { readonly label: string } & ChakraCheckbox.RootProps) => (
  <ChakraCheckbox.Root {...props}>
    <ChakraCheckbox.HiddenInput />
    <ChakraCheckbox.Control />
    <ChakraCheckbox.Label>{label}</ChakraCheckbox.Label>
  </ChakraCheckbox.Root>
);

const Heading = ({ children }: { readonly children: string }) => (
  <Text color="fg.muted" fontSize="sm" fontWeight="semibold">
    {children}
  </Text>
);

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: "`sm` is the recipe default, so an unsized checkbox matches it." } },
  },
  render: () => (
    <SimpleGrid alignItems="center" columns={2} gap={4} width="fit-content">
      {[undefined, ...sizes].map((size) => (
        <Fragment key={size ?? "default"}>
          <Text color="fg.muted" fontFamily="mono" fontSize="sm">
            {size ?? "default"}
          </Text>
          <Box>
            <Item defaultChecked label="Label" size={size} />
          </Box>
        </Fragment>
      ))}
    </SimpleGrid>
  ),
};

export const States: Story = {
  parameters: { docs: { description: { story: "Unchecked, checked, disabled and invalid." } } },
  render: () => (
    <VStack align="start" gap={4}>
      <Heading>Unchecked</Heading>
      <Item label="Unchecked" />
      <Heading>Checked</Heading>
      <Item defaultChecked label="Checked" />
      <Heading>Disabled</Heading>
      <Item disabled label="Disabled" />
      <Item defaultChecked disabled label="Disabled checked" />
      <Heading>Invalid</Heading>
      <Item invalid label="Invalid" />
    </VStack>
  ),
};

export const Playground: Story = {
  args: { checked: undefined, disabled: false, invalid: false, size: "sm" },
  argTypes: {
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    size: { control: "select", options: sizes },
  },
  parameters: { docs: { description: { story: "Try the props live." } } },
  render: (args) => (
    <ChakraCheckbox.Root {...args}>
      <ChakraCheckbox.HiddenInput />
      <ChakraCheckbox.Control />
      <ChakraCheckbox.Label>Checkbox</ChakraCheckbox.Label>
    </ChakraCheckbox.Root>
  ),
};
