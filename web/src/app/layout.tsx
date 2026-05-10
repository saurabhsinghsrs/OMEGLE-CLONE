import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Incognito | Anonymous video chat ",
  description: "Incognito Random video or voice chat with Random persons",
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
