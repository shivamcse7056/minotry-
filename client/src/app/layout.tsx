import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/providers/AppProviders";
import { BASE_COLORS, UI_MESSAGES } from "@/constants";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-primary",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${UI_MESSAGES.APP_NAME} — ${UI_MESSAGES.APP_TAGLINE}`,
  description:
    "Secure inventory management platform with two-token JWT authentication, refresh rotation, and RBAC.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: BASE_COLORS.PRIMARY,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans bg-surface text-ink">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
