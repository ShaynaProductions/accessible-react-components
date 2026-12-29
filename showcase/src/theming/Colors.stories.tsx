import type { Meta, StoryObj } from "@storybook/react-vite";
import ColorsTable from "./Colors";
import "./colors.css";

const meta = {
    title: "Theme System/Colors",
    component: ColorsTable,
    parameters: {
        layout: "padded",
    },
    // tags: ["autodocs"],
    args: {
        colorScale: [
            "gray",
            "frenchblue",
            "amber",
            "teal",
            "red",
        ],
    },
    argTypes: {},
} satisfies Meta<typeof ColorsTable>;

export default meta;

type Story = StoryObj<typeof meta>;

function DefaultRender(args: Story["args"]) {
    return <ColorsTable colorScale={args?.colorScale ?? []} />;
}

export const Default: Story = {
    args: {
        ...meta.args,
    },
    render: DefaultRender,
};
