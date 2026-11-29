import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";

import "./globals.css";
import CustomLayout from "@/layout-provider";

export const metadata: Metadata = {
  metadataBase: new URL("https://horizonproperties.example.com"),
  title: {
    default: "Horizon Properties — Exceptional Homes & Investments",
    template: "%s | Horizon Properties",
  },
  description:
    "Horizon Properties curates exceptional homes, private estates and investment opportunities in the world's most desirable locations.",
  openGraph: {
    title: "Horizon Properties — Exceptional Homes & Investments",
    description:
      "Premium properties in prime locations. Find your dream home or the perfect investment with confidence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <CustomLayout>{children}</CustomLayout>

        <Toaster position="top-center" reverseOrder={false} />
      </body>
    </html>
  );
}
