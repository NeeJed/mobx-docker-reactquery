import type { Metadata } from "next";
import "./globals.css";
import Providers from "./components/Prodivers";

export const metadata: Metadata = {
  title: "MobX and Docker",
  description:
    "Testing and studying some sort of techs, like MobX, Docker and again Tanstack React Query",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
