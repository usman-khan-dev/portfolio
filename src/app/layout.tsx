import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Usman Khan — Software Engineer",
  description:
    "A portfolio of thoughtful digital products, reliable web applications, and useful software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
