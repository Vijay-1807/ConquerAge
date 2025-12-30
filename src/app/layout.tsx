import type { Metadata, Viewport } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import StyledJsxRegistry from "@/lib/registry";
import LoaderWrapper from "@/components/LoaderWrapper";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { SidebarContextProvider } from "@/context/SidebarContextProvider";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: {
    default: "ConquerAge - Premium Fashion",
    template: "%s | ConquerAge",
  },
  description: "ConquerAge - Premium Fashion. Discover our exclusive collection of stylish, high-quality fashion items. Elevate your wardrobe with our premium designs.",
  keywords: ["ConquerAge", "Premium Fashion", "Fashion", "Clothing", "Style", "Wardrobe", "Designer Clothes"],
  authors: [{ name: "ConquerAge" }],
  creator: "ConquerAge",
  publisher: "ConquerAge",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://conquerage.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "ConquerAge",
    title: "ConquerAge - Premium Fashion",
    description: "Discover our exclusive collection of stylish, high-quality fashion items. Elevate your wardrobe with our premium designs.",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "ConquerAge Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ConquerAge - Premium Fashion",
    description: "Discover our exclusive collection of stylish, high-quality fashion items. Elevate your wardrobe with our premium designs.",
    images: ["/android-chrome-512x512.png"],
    creator: "@conquerage",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
      },
    ],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="4e7f6a4a-880f-435e-b117-480dbc5846c8"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
<LoaderWrapper>
            <AuthProvider>
              <CartProvider>
                <WishlistProvider>
                  <SidebarContextProvider>
                    <StyledJsxRegistry>{children}</StyledJsxRegistry>
                    <VisualEditsMessenger />
                  </SidebarContextProvider>
                </WishlistProvider>
              </CartProvider>
            </AuthProvider>
          </LoaderWrapper>
      </body>
    </html>
  );
}
