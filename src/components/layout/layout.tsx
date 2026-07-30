import "./globals.css";
import { ThemeProvider } from "@/providers/theme-provider";

export const metadata = {
  title: "Orez OS",
  description: "The Creative Operating System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}