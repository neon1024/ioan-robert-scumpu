import Navbar from "./components/Navbar/Navbar";
import "./globals.css";
import StyledComponentsRegistry from "./lib/StyledComponentsRegistry";
import ThemeProvider from "./styles/ThemeProvider";

const themeScript = `
  (function () {
    try {
      const savedTheme = localStorage.getItem("theme");
      const theme = savedTheme === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
    } catch {
      document.documentElement.dataset.theme = "light";
    }
  })();
`;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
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
