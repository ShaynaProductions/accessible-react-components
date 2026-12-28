import type React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Controls,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs/blocks";

import { getElementAriaArgTypes } from "accessible-react-components";

import {
  AriaArgTypesContent,
  commonComponentArgs,
  commonComponentArgTypes,
  focusArgTypes,
  returnFocusProps,
  StorybookDisclosure,
  type StoryFocusTypes,
} from "../../../../../storybook";
import type { ButtonProps } from "../ButtonTypes";
import { ButtonFixture } from "./Button.fixtures";

const buttonAriaArgTypes = getElementAriaArgTypes("button", "button");
const ariaAttributeNames = Object.keys(buttonAriaArgTypes);

type StoryButtonProps = StoryFocusTypes & ButtonProps;
type ButtonStoryAdapterProps = Omit<
  StoryButtonProps,
  keyof typeof buttonAriaArgTypes
>;

function ButtonStoryAdapter(props: ButtonStoryAdapterProps) {
  const { isActive, isFocused, isHovered, ...buttonProps } = props;

  return (
    <ButtonFixture
      {...buttonProps}
      {...returnFocusProps({ isActive, isFocused, isHovered })}
    />
  );
}

const handleOnPress = () => {
  alert("button pressed");
};

const meta = {
  title: "Components/Base/Button",
  component: ButtonStoryAdapter as React.ComponentType<StoryButtonProps>,

  parameters: {
    layout: "padded",
    docs: {
      page: () => (
        <>
          <Title />
          <Description />
          <Primary />

          <StorybookDisclosure title="Design Props" open={false}>
            <Controls include={["isActive", "isFocused", "isHovered"]} />
          </StorybookDisclosure>
          <StorybookDisclosure title="Button Props">
            <Controls
              exclude={[
                ...ariaAttributeNames,
                "isActive",
                "isFocused",
                "isHovered",
              ]}
              sort="none"
            />
          </StorybookDisclosure>
          <StorybookDisclosure title="ARIA Attributes">
            <AriaArgTypesContent element="button" role="button" />
          </StorybookDisclosure>
          <Stories />
        </>
      ),
    },
  },
  tags: ["autodocs"],
  args: {
    isActive: false,
    isFocused: false,
    isHovered: false,
    children: "Name",
    ...commonComponentArgs,
    id: undefined,
    isDisabled: undefined,
    recipe: undefined,
    onPress: handleOnPress,
  },
  argTypes: {
    ...focusArgTypes,
    ...commonComponentArgTypes,
    children: {
      control: "text",
      description: "Content rendered inside the button.",
      table: { defaultValue: { summary: '"Name" (story default)' } },
    },
    isDisabled: {
      control: "boolean",
      type: "boolean",
      default: false,
      description:
        "Prevents activation and sets `aria-disabled`; unlike native `disabled`, the button remains focusable and available to screen readers while tabbing through.",
      table: { defaultValue: { summary: "false" } },
    },
    role: {
      control: "select",
      options: ["button", "combobox", "switch"],
      description:
        "ARIA role applied to the button; role-specific ARIA attributes are validated against this role.",
    },
    type: {
      control: "select",
      options: ["button", "submit", "reset"],
      description:
        "Defines how the button behaves in a form: `button`, `submit`, or `reset`.",
    },
    callingComponent: {
      ...commonComponentArgTypes.callingComponent,
      description:
        "Component name used by accessibility validation to identify where an invalid ARIA attribute originated.",
    },
    recipe: {
      ...commonComponentArgTypes.recipe,
      description: "Theme recipe name used to apply styles to the button.",
    },
    id: {
      description: "Unique identifier for the button element.",
    },
    onPress: {
      description:
        "Called when the enabled button is clicked or activated with Enter or Space.",
    },
    ref: {
      control: false,
      description: "Ref to the underlying button element.",
    },
    ...buttonAriaArgTypes,
  },
} satisfies Meta<StoryButtonProps>;

export default meta;

type Story = StoryObj<typeof meta>;

function DefaultRender(args: StoryButtonProps) {
  const { isActive, isFocused, isHovered, ...rest } = args;

  const buttonProps = {
    ...rest,
    ...returnFocusProps({ isActive, isFocused, isHovered }),
  };
  return <ButtonFixture {...buttonProps} />;
}

export const Default: Story = {
  args: { ...meta.args },
  parameters: { controls: { sort: "none" } },
  render: DefaultRender,
};