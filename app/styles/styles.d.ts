import "styled-components";

declare module "styled-components" {
    export interface DefaultTheme {
        colors: {
            background: string;
            surface: string;
            surfaceSecondary: string;
            border: string;
            textPrimary: string;
            textSecondary: string;
            primary: string;
            accent: string;
        };
    }
}
