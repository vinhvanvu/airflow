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

import { Box, SimpleGrid, Table as ChakraTable, Text, VStack } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const sizes = ["sm", "md", "lg"] as const;

const meta = {
  component: ChakraTable.Root,
  parameters: {
    docs: {
      description: {
        component:
          "Chakra's Table, styled by Flo's `table` slot recipe (libs/flo/theme/recipes.ts). Not a Flo component yet: import it from `@chakra-ui/react`. The recipe only makes `sm` the default size (cell padding 2 instead of 3 for `md`). Use it for simple static tables; the recipe says nothing about sorting or pagination.",
      },
    },
  },
  title: "Components/Data/Table",
} satisfies Meta<typeof ChakraTable.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

const rows = ["extract", "transform", "load"];

const Sample = (props: ChakraTable.RootProps) => (
  <ChakraTable.Root {...props}>
    <ChakraTable.Header>
      <ChakraTable.Row>
        <ChakraTable.ColumnHeader>Task</ChakraTable.ColumnHeader>
        <ChakraTable.ColumnHeader>State</ChakraTable.ColumnHeader>
      </ChakraTable.Row>
    </ChakraTable.Header>
    <ChakraTable.Body>
      {rows.map((row) => (
        <ChakraTable.Row key={row}>
          <ChakraTable.Cell>{row}</ChakraTable.Cell>
          <ChakraTable.Cell>success</ChakraTable.Cell>
        </ChakraTable.Row>
      ))}
    </ChakraTable.Body>
  </ChakraTable.Root>
);

export const Sizes: Story = {
  parameters: {
    docs: { description: { story: "`sm` is the recipe default, so an unsized table matches it." } },
  },
  render: () => (
    <SimpleGrid alignItems="start" columns={2} gap={4} width="400px">
      {[undefined, ...sizes].map((size) => (
        <Fragment key={size ?? "default"}>
          <Text color="fg.muted" fontFamily="mono" fontSize="sm">
            {size ?? "default"}
          </Text>
          <Box>
            <Sample size={size} />
          </Box>
        </Fragment>
      ))}
    </SimpleGrid>
  ),
};

export const Variants: Story = {
  parameters: {
    docs: {
      description: { story: "Chakra's own `striped` and `interactive` props, unchanged by the recipe." },
    },
  },
  render: () => (
    <VStack align="stretch" gap={6} width="400px">
      <Text color="fg.muted" fontSize="sm" fontWeight="semibold">
        Striped
      </Text>
      <Sample striped />
      <Text color="fg.muted" fontSize="sm" fontWeight="semibold">
        Interactive
      </Text>
      <Sample interactive />
    </VStack>
  ),
};

export const Playground: Story = {
  args: { interactive: false, size: "sm", striped: false },
  argTypes: {
    interactive: { control: "boolean" },
    size: { control: "select", options: sizes },
    striped: { control: "boolean" },
  },
  parameters: { docs: { description: { story: "Try the props live." } } },
  render: (args) => <Sample {...args} />,
};
