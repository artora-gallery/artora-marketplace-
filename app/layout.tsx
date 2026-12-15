
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ARTORA | Discover Exceptional Art",
  description:
    "Discover and purchase original and digital artwork from independent artists worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
