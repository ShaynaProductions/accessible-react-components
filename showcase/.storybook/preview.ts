import "../theme-system/index.css";
import "../src/styles.css";
import "../../storybook/storybookDisclosure.css";
import type {Preview} from "@storybook/react";

const preview: Preview = {
    parameters: {
        controls: {
            sort: "alpha", matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        docs: {
            argTypes: {
                sort: "alpha",
            }, a11y: {
                test: "error",
            },
        },
    },
};

export default preview;