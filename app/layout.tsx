import Navbar from "./components/Navbar/Navbar";
import "./globals.css";
import StyledComponentsRegistry from "./lib/StyledComponentsRegistry";
import ThemeProvider from "./styles/ThemeProvider";

import { THEMES } from "./constants";

const themeScript = `
  (function () {
    try {
      const savedTheme = localStorage.getItem("theme");
      const theme = savedTheme === "${THEMES.DARK}" ? "${THEMES.DARK}" : "${THEMES.LIGHT}";
      document.documentElement.dataset.theme = theme;
    } catch {
      document.documentElement.dataset.theme = "${THEMES.LIGHT}";
    }
  })();
`;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>

            <body>
                <StyledComponentsRegistry>
                    <ThemeProvider>
                        <Navbar />
                        {children}
                    </ThemeProvider>
                </StyledComponentsRegistry>
            </body>
        </html>
    );
}
