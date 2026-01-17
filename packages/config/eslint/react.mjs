import { baseConfig } from "./base.mjs";
import reactPlugin from "eslint-plugin-react";

export const reactConfig = [
    ...baseConfig,
    {
        plugins: {
            react: reactPlugin,
        },
        rules: {
            ...reactPlugin.configs.recommended.rules,
            "react/react-in-jsx-scope": "off", // Not needed in React 17+
        },
        settings: {
            react: {
                version: "detect",
            },
        },
    },
];
