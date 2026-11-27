import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Socialite Connections | London business networking & social events",
  description:
    "Business networking and social events for London's entrepreneurs, founders, professionals and investors, hosted almost every night at the city's finest venues.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Socialite Connections | Network. Inspire. Socialise.",
    description: "London business networking and social events, curated by industry.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0c0c0d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')`,
          }}
        />
      </head>
      <body className="grain">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
