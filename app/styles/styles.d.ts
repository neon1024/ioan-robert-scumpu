import "styled-components";

declare module "styled-components" {
    export interface DefaultTheme {
        colors: {
            background: string;
            surface: string;
            text: string;
            textSecondary: string;
            accent: string;
            border: string;
            highlight: string;
            accentStrong: string;
        };
    }
}
