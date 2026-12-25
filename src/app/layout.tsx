import type { Metadata } from "next";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goals Performance Centre — Book a time | Demo by Uptisement",
  description:
    "Demo booking experience for Goals Performance Centre in Cambridge, ON. Metabolic and body composition coaching with Coach Marc St. Pierre — book a time online in under a minute.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Goals Performance Centre — Book a time | Demo by Uptisement",
    description:
      "Demo booking experience for Goals Performance Centre in Cambridge, ON.",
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
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
