import { Meta, StoryObj } from "@storybook/react-vite";
import {
    Controls,
    Description,
    Primary,
    Stories,
    Title,
} from "@storybook/addon-docs/blocks";
import { ButtonFixture } from "./Button.fixtures";
import Button from "../Button";
import { ButtonProps } from "../ButtonTypes";
import { getElementAriaArgTypes } from "@/helpers";
import {
    AriaArgTypesContent,
    htmlAttributeArgTypes,
    StorybookDisclosure,
} from "@/../storybook/";

const buttonAriaArgTypes = getElementAriaArgTypes("button", "button");

const handleOnPress = () => {
    alert("button pressed");
};

const meta = {
    title: "Elements/Button",
    component: Button,
    parameters: {
        layout: "padded",
        docs: {
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Primary />
                    <StorybookDisclosure title="Button Props">
                        <Controls exclude={Object.keys(buttonAriaArgTypes)} sort="alpha" />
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
        children: "Button",
        id: undefined,
        isDisabled: false,
        onPress: handleOnPress,
        role: undefined,
        type: "button",
    },
    argTypes: {
        children: {
            control: "text",
            table: { defaultValue: { summary: '"Button" (story default)' } },
        },
        isDisabled: {
            control: "boolean",
            type: "boolean",
            table: { defaultValue: { summary: "false" } },
        },
        role: {
            control: "select",
            options: ["button", "combobox", "switch"],
        },
        type: {
            control: "select",
            type: "string",
            options: ["button", "submit", "reset"],
            table: { defaultValue: { summary: '"button" (story default)' } },
        },
        ref: { control: false },

        ...htmlAttributeArgTypes,
        ...buttonAriaArgTypes,
    },
} satisfies Meta<ButtonProps>;

export default meta;

type Story = StoryObj<typeof meta>;

function DefaultRender(args: ButtonProps) {
    const buttonProps: ButtonProps = {
        ...args,
    };
    return <ButtonFixture {...buttonProps} />;
}



export const ButtonDefault: Story = {
    args: { ...meta.args },
    parameters: { controls: { sort: "none" } },
    render: DefaultRender,
};