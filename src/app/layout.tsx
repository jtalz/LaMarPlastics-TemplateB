import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LaMar Plastics · Template B (Industrial)",
  description:
    "LaMar Plastics homepage design concept — Industrial. Babou Studio template for client review.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
