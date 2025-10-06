import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "@/components/footer";

export const metadata = {
  title: "Portfolio",
  description: "Experiencia sensorial",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <ThemeProvider>
          {children}</ThemeProvider>
        <Footer />
      </body>
    </html>
  );
}
