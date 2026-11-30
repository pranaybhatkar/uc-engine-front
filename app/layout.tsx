import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UC Repeat-Booking Discovery Engine",
  description:
    "Reads public posts about Urban Company and shows where customers drop off before booking a second service.",
  openGraph: {
    title: "UC Repeat-Booking Discovery Engine",
    description:
      "Reads public posts about Urban Company and shows where customers drop off before booking a second service.",
  },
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
