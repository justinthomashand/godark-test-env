import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Go Dark — Test Environment",
  description: "Internal pathway viewer for Go Dark cell structure validation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
