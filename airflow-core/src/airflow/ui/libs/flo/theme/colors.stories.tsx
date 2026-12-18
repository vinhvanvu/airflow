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
import { useState, type ReactNode } from "react";

import {
  Box,
  chakra,
  Code,
  Heading,
  HStack,
  List,
  Separator,
  SimpleGrid,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { LuCheck, LuX } from "react-icons/lu";

import { Button } from "../button";
import { colors } from "./colors";
import { semanticColors } from "./semanticColors";

const meta: Meta = {
  parameters: {
    docs: {
      description: {
        component:
          "Flo's color system: brand and task-state colors, the raw palette scales, and the semantic tokens that switch between light and dark.",
      },
    },
  },
  tags: ["!autodocs"],
  title: "Foundations/Colors",
};

export default meta;

type Story = StoryObj;

type Tokens = Record<string, { readonly value: unknown }>;

const tokensOf = (palette: string): Tokens =>
  (semanticColors as unknown as Record<string, Tokens>)[palette] ?? {};

// "{colors.green.600}" -> "green.600"; "white" stays "white".
const toRawToken = (ref: string) => ref.replace(/^\{colors\.(?<token>.+)\}$/u, "$<token>");

const modeValue = (palette: string, token: string, mode: "_dark" | "_light"): string => {
  const { value } = tokensOf(palette)[token] ?? { value: "" };

  return toRawToken(typeof value === "string" ? value : String((value as Record<string, string>)[mode]));
};

// The palette a semantic palette is built from, read off its `solid` token.
const scaleOf = (palette: string) => toRawToken(modeValue(palette, "solid", "_light")).split(".")[0] ?? "";

const TASK_STATES = [
  "success",
  "failed",
  "running",
  "queued",
  "scheduled",
  "skipped",
  "up_for_retry",
  "up_for_reschedule",
  "upstream_failed",
  "restarting",
  "deferred",
  "awaiting_input",
  "removed",
  "none",
  "no_status",
] as const;

const SHOWN_PALETTES = ["brand", "danger", ...TASK_STATES];

const CopySwatch = ({ h, token }: { h: number | string; token: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard.writeText(token).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      },
      () => undefined,
    );

  return (
    <chakra.button
      _focusVisible={{ outline: "2px solid", outlineColor: "fg", outlineOffset: "2px" }}
      _hover={{ shadow: "md", transform: "translateY(-2px)" }}
      alignItems="center"
      aria-label={`Copy ${token}`}
      bg={token}
      borderColor="border"
      borderRadius="md"
      borderWidth="1px"
      cursor="pointer"
      display="flex"
      h={h}
      justifyContent="center"
      onClick={() => void copy()}
      transition="box-shadow 0.2s, transform 0.2s"
      type="button"
      w="100%"
    >
      <Text
        aria-live="polite"
        bg={copied ? "bg" : undefined}
        borderRadius="sm"
        color="fg"
        fontSize="xs"
        px={1}
      >
        {copied ? "Copied" : undefined}
      </Text>
    </chakra.button>
  );
};

const Section = ({ children, intro, title }: { children: ReactNode; intro?: string; title: string }) => (
  <>
    <Heading mb={4} size="lg">
      {title}
    </Heading>
    {intro === undefined ? undefined : (
      <Text color="fg.muted" mb={6}>
        {intro}
      </Text>
    )}
    {children}
    <Separator my={8} />
  </>
);

const ColorSwatch = ({ name, token, usage }: { name: string; token: string; usage: string }) => (
  <VStack align="stretch" gap={2}>
    <CopySwatch h="80px" token={token} />
    <Text fontWeight="semibold">{name}</Text>
    <Code fontSize="xs">{token}</Code>
    <Text color="fg.muted" fontSize="xs">
      {usage}
    </Text>
  </VStack>
);

const ColorScale = ({ palette, shades }: { palette: string; shades: Array<string> }) => (
  <Box mb={8}>
    <Heading mb={4} size="sm" textTransform="capitalize">
      {palette} scale
    </Heading>
    <SimpleGrid columns={{ base: 4, md: 12 }} gap={2}>
      {shades.map((shade) => {
        const token = shade === "" ? palette : `${palette}.${shade}`;

        return (
          <VStack data-testid="scale-swatch" gap={1} key={token}>
            <CopySwatch h={16} token={token} />
            <Text fontSize="xs" fontWeight="semibold">
              {shade === "" ? palette : shade}
            </Text>
          </VStack>
        );
      })}
    </SimpleGrid>
  </Box>
);

const ModeCell = ({ value }: { value: string }) => (
  <Table.Cell>
    <HStack gap={2}>
      <Box bg={value} borderColor="border" borderRadius="sm" borderWidth="1px" flexShrink={0} h={4} w={4} />
      <Text fontFamily="mono" fontSize="sm">
        {value}
      </Text>
    </HStack>
  </Table.Cell>
);

const CodeBlock = ({ children }: { children: string }) => (
  <Box bg="bg.muted" borderRadius="md" mb={6} p={4}>
    <Code bg="transparent" display="block" fontSize="sm" whiteSpace="pre">
      {children}
    </Code>
  </Box>
);

const Rules = ({ icon, items, title }: { icon: ReactNode; items: Array<ReactNode>; title: string }) => (
  <Box>
    <HStack mb={3}>
      {icon}
      <Heading size="sm">{title}</Heading>
    </HStack>
    <List.Root gap={2} variant="plain">
      {items.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <List.Item fontSize="sm" key={index}>
          <span>{item}</span>
        </List.Item>
      ))}
    </List.Root>
  </Box>
);

export const Colors: Story = {
  render: () => (
    <Box maxW="1200px" p={6}>
      <Heading mb={2}>Colors</Heading>
      <Text color="fg.muted" mb={8}>
        Flo&apos;s colors come in two layers: raw scales (50 to 950) and semantic tokens that pick a shade per
        color mode. Use the toolbar to flip between light and dark.
      </Text>

      <Separator my={8} />

      <Section
        intro="Brand and danger carry the Flo Button. Task state colors are the Airflow task states. Click a swatch to copy its token."
        title="Brand and State Colors"
      >
        <Heading mb={4} size="md">
          Primary
        </Heading>
        <SimpleGrid columns={{ base: 2, md: 4 }} gap={6} mb={8}>
          <ColorSwatch
            name="Brand"
            token="brand.solid"
            usage="Primary actions: the Button's primary, secondary and link variants"
          />
          <ColorSwatch
            name="Danger"
            token="danger.solid"
            usage="Destructive actions: the Button's destructive variant"
          />
        </SimpleGrid>

        <Heading mb={4} size="md">
          Task states
        </Heading>
        <SimpleGrid columns={{ base: 2, md: 4 }} gap={6} mb={8}>
          {TASK_STATES.map((state) => (
            <ColorSwatch
              key={state}
              name={state}
              token={`${state}.solid`}
              usage={`Task state ${state}, drawn from the ${scaleOf(state)} scale`}
            />
          ))}
        </SimpleGrid>
      </Section>

      <Section
        intro="Every palette in colors.ts, from 50 (lightest) to 950 (darkest). Raw scale tokens are the same in light and dark. Click a swatch to copy its token."
        title="Color Scales"
      >
        {Object.entries(colors).map(([palette, scale]) => (
          <ColorScale key={palette} palette={palette} shades={"value" in scale ? [""] : Object.keys(scale)} />
        ))}
      </Section>

      <Section
        intro="Each semantic token resolves to a raw shade per color mode. Brand, danger and the task states are shown. The Tailwind palettes (red, blue, and so on) follow the same seven tokens."
        title="Semantic Tokens"
      >
        <Table.ScrollArea mb={6}>
          <Table.Root size="sm">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Token Name</Table.ColumnHeader>
                <Table.ColumnHeader>Light Mode</Table.ColumnHeader>
                <Table.ColumnHeader>Dark Mode</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {SHOWN_PALETTES.flatMap((palette) =>
                Object.keys(tokensOf(palette)).map((token) => (
                  <Table.Row data-testid={`row-${palette}.${token}`} key={`${palette}.${token}`}>
                    <Table.Cell>
                      <Code fontSize="sm">{`${palette}.${token}`}</Code>
                    </Table.Cell>
                    <ModeCell value={modeValue(palette, token, "_light")} />
                    <ModeCell value={modeValue(palette, token, "_dark")} />
                  </Table.Row>
                )),
              )}
            </Table.Body>
          </Table.Root>
        </Table.ScrollArea>
      </Section>

      <Section title="Usage Guidelines">
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={8} mb={6}>
          <Rules
            icon={<LuCheck color="var(--chakra-colors-success-solid)" />}
            items={[
              "Use semantic tokens such as brand.solid and success.fg so colors follow light and dark",
              <>
                Put <Code fontSize="xs">contrast</Code> text on <Code fontSize="xs">solid</Code> fills
              </>,
              "Use the Button variants for brand and danger actions",
              "Check both light and dark modes",
            ]}
            title="Do"
          />
          <Rules
            icon={<LuX color="var(--chakra-colors-danger-solid)" />}
            items={[
              <>
                Don&apos;t use raw scale tokens like <Code fontSize="xs">gray.500</Code> for things that
                should follow color mode; they stay the same in both
              </>,
              "Don't use task state colors as decoration; they mean a task state",
              "Don't set raw color values on components",
            ]}
            title="Don't"
          />
        </SimpleGrid>
      </Section>

      <Heading mb={4} size="lg">
        Code Examples
      </Heading>
      <Heading mb={3} size="sm">
        Brand and danger colors
      </Heading>
      <HStack gap={3} mb={3}>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">Destructive</Button>
      </HStack>
      <CodeBlock>{`import { Button } from "flo";

<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="link">Link</Button>
<Button variant="destructive">Delete</Button>`}</CodeBlock>

      <Heading mb={3} size="sm">
        Semantic tokens
      </Heading>
      <CodeBlock>{`// Good: semantic tokens switch with color mode
<Box bg="bg.subtle" borderColor="border">
  <Text color="fg">Primary text</Text>
  <Text color="fg.muted">Secondary text</Text>
</Box>

// Avoid: raw tokens do not
<Box bg="gray.100" borderColor="gray.200">
  <Text color="gray.900">Text</Text>
</Box>`}</CodeBlock>
    </Box>
  ),
};
