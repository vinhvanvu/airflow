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

import { Box, defaultConfig, HStack, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { LuArrowRight, LuDownload, LuPlay, LuTrash2 } from "react-icons/lu";

import { Button, ButtonGroup, type ButtonProps, type ButtonVariant } from "./index";

const variants: Array<ButtonVariant> = ["primary", "secondary", "ghost", "destructive", "link"];
// Read from Chakra's recipe, which Flo's button recipe keeps, so a size added upstream shows up here.
const sizes = Object.keys(defaultConfig.theme?.recipes?.button?.variants?.size ?? {}) as Array<
  Extract<ButtonProps["size"], string>
>;

const meta: Meta<typeof Button> = {
  args: { children: "Button", disabled: false, loading: false, size: "sm", variant: "primary" },
  argTypes: {
    children: { control: "text" },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    size: { control: "select", options: sizes },
    variant: { control: "select", options: variants },
  },
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "Five variants, one per job a button does: primary, secondary, ghost, link and destructive. Each draws in brand, or danger for destructive, so Button takes no `colorPalette`. A button that needs a look outside these five imports Chakra's Button directly, with an `oxlint-disable-next-line airflow/flo-boundary` comment that says why.",
      },
    },
  },
  title: "Components/Actions/Button",
};

export default meta;

type Story = StoryObj<typeof Button>;

const note = (text: string) => ({ docs: { description: { story: text } } });

const Label = ({ children }: { readonly children: string }) => (
  <Text color="fg.muted" fontFamily="mono" fontSize="sm">
    {children}
  </Text>
);

const Heading = ({ children }: { readonly children: string }) => (
  <Text color="fg.muted" fontSize="sm" fontWeight="semibold">
    {children}
  </Text>
);

export const Variants: Story = {
  parameters: note(
    [
      "One button per variant. When to use each:",
      "",
      "- **primary**: the main action of a view, and the default. Use one per view. Not for a delete confirm (destructive) or a second action beside it (secondary).",
      "- **secondary**: any other action: filters, clearing, choosing between options in a modal. Not when the action is the main one in the view.",
      "- **ghost**: a quiet action in dense content: a row, card, list or popover. Not for the main action of a view, where it is easy to miss.",
      "- **destructive**: the confirm of a delete, such as the button in a delete dialog. Not for the button that opens the dialog, or for actions that can be undone.",
      "- **link**: an action that reads as text, such as a count or label inside a sentence or cell that opens something. Not for buttons that stand alone as actions.",
    ].join("\n"),
  ),
  render: (args) => (
    <VStack align="start" gap={6}>
      {variants.map((variant) => (
        <HStack align="center" gap={4} key={variant}>
          <Box w="96px">
            <Label>{variant}</Label>
          </Box>
          <Button {...args} variant={variant} />
        </HStack>
      ))}
    </VStack>
  ),
};

export const Sizes: Story = {
  parameters: note("Every size in Chakra's button recipe, for each variant. Flo's default is `sm`."),
  render: (args) => (
    <SimpleGrid alignItems="center" columns={sizes.length + 1} gap={4}>
      <Box />
      {sizes.map((size) => (
        <Label key={size}>{size}</Label>
      ))}
      {variants.map((variant) => (
        <Fragment key={variant}>
          <Label>{variant}</Label>
          {sizes.map((size) => (
            <Box key={size}>
              <Button {...args} size={size} variant={variant} />
            </Box>
          ))}
        </Fragment>
      ))}
    </SimpleGrid>
  ),
};

export const States: Story = {
  parameters: note(
    "Disabled drops the click and dims the button. Loading disables it and shows a spinner, with the loading text when there is one. Say why a button is disabled in nearby text or a tooltip when it isn't obvious.",
  ),
  render: (args) => (
    <VStack align="start" gap={6}>
      <Heading>Disabled</Heading>
      <HStack gap={4}>
        {variants.map((variant) => (
          <Button {...args} disabled key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
      </HStack>
      <Heading>Loading</Heading>
      <HStack gap={4}>
        {variants.map((variant) => (
          <Button {...args} key={variant} loading variant={variant}>
            {variant}
          </Button>
        ))}
      </HStack>
      <Heading>Loading with text</Heading>
      <HStack gap={4}>
        {variants.map((variant) => (
          <Button {...args} key={variant} loading loadingText="Saving…" variant={variant}>
            {variant}
          </Button>
        ))}
      </HStack>
    </VStack>
  ),
};

export const WithIcons: Story = {
  parameters: note(
    "Flo's Button has no `leftIcon` or `rightIcon`: put the icon in the children, before or after the label. Icons come from react-icons.",
  ),
  render: (args) => (
    <VStack align="start" gap={6}>
      <Heading>Leading icon</Heading>
      <HStack gap={4}>
        <Button {...args}>
          <LuPlay /> Trigger
        </Button>
        <Button {...args} variant="secondary">
          <LuDownload /> Download
        </Button>
      </HStack>
      <Heading>Trailing icon</Heading>
      <HStack gap={4}>
        <Button {...args}>
          Continue <LuArrowRight />
        </Button>
        <Button {...args} variant="ghost">
          Next <LuArrowRight />
        </Button>
      </HStack>
      <Heading>Destructive</Heading>
      <HStack gap={4}>
        <Button {...args} variant="destructive">
          <LuTrash2 /> Delete
        </Button>
      </HStack>
    </VStack>
  ),
};

export const Group: Story = {
  args: { variant: "secondary" },
  parameters: note(
    "ButtonGroup passes `variant` and `size` to its buttons. `attached` joins them into one control.",
  ),
  render: (args) => (
    <ButtonGroup attached size={args.size} variant={args.variant}>
      {["Expand", "Collapse"].map((label) => (
        <Button key={label}>{label}</Button>
      ))}
    </ButtonGroup>
  ),
};

export const Playground: Story = {
  parameters: note("Change the variant, size and state from the controls."),
};
