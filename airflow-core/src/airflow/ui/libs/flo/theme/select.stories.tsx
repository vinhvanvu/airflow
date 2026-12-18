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

import {
  createListCollection,
  Box,
  Portal,
  SimpleGrid,
  Select as ChakraSelect,
  Text,
  VStack,
} from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const sizes = ["sm", "md", "lg"] as const;

const options = ["One", "Two", "Three"];
const collection = createListCollection<unknown>({ items: options });

const meta = {
  args: { collection },
  component: ChakraSelect.Root,
  parameters: {
    docs: {
      description: {
        component:
          "Chakra's Select, styled by Flo's `select` slot recipe (libs/flo/theme/recipes.ts). Not a Flo component yet: import it from `@chakra-ui/react`. The recipe only makes `sm` the default size. Use it to pick from a short fixed list.",
      },
    },
  },
  title: "Components/Forms/Select",
} satisfies Meta<typeof ChakraSelect.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

const Item = ({ label, ...props }: { readonly label: string } & Partial<ChakraSelect.RootProps>) => (
  <ChakraSelect.Root collection={collection} width="240px" {...props}>
    <ChakraSelect.HiddenSelect />
    <ChakraSelect.Label>{label}</ChakraSelect.Label>
    <ChakraSelect.Control>
      <ChakraSelect.Trigger>
        <ChakraSelect.ValueText placeholder="Pick one" />
      </ChakraSelect.Trigger>
      <ChakraSelect.IndicatorGroup>
        <ChakraSelect.Indicator />
      </ChakraSelect.IndicatorGroup>
    </ChakraSelect.Control>
    <Portal>
      <ChakraSelect.Positioner>
        <ChakraSelect.Content>
          {options.map((option) => (
            <ChakraSelect.Item item={option} key={option}>
              {option}
              <ChakraSelect.ItemIndicator />
            </ChakraSelect.Item>
          ))}
        </ChakraSelect.Content>
      </ChakraSelect.Positioner>
    </Portal>
  </ChakraSelect.Root>
);

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: "`sm` is the recipe default, so an unsized select matches it." } },
  },
  render: () => (
    <SimpleGrid alignItems="center" columns={2} gap={4} width="fit-content">
      {[undefined, ...sizes].map((size) => (
        <Fragment key={size ?? "default"}>
          <Text color="fg.muted" fontFamily="mono" fontSize="sm">
            {size ?? "default"}
          </Text>
          <Box>
            <Item label="Value" size={size} />
          </Box>
        </Fragment>
      ))}
    </SimpleGrid>
  ),
};

export const States: Story = {
  parameters: { docs: { description: { story: "Enabled and disabled. Click a select to open its list." } } },
  render: () => (
    <VStack align="start" gap={4}>
      <Item label="Enabled" />
      <Item disabled label="Disabled" />
    </VStack>
  ),
};

export const Playground: Story = {
  args: { disabled: false, size: "sm" },
  argTypes: {
    disabled: { control: "boolean" },
    size: { control: "select", options: sizes },
  },
  parameters: { docs: { description: { story: "Try the props live." } } },
  render: (args) => <Item label="Value" {...args} />,
};
