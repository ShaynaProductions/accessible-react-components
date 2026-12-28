import type { Meta, StoryObj } from "@storybook/react-vite";

import { ExtendedButton } from "./index";

const meta = {
  title: "Showcase/ExtendedButton",
  component: ExtendedButton,
} satisfies Meta<typeof ExtendedButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};