import type { Metadata } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/caveat";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/data";

const title = "Renish R — Software Developer";
const description =
  "Renish R builds full-stack applications in TypeScript and Python. Explore TerraVise, a project for querying and comparing aerial imagery, and more work on GitHub.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: siteConfig.fullName }],
  metadataBase: new URL(siteConfig.url),
  openGraph: { type: "website", title, description, url: siteConfig.url, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}`,
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
