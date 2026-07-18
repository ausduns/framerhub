import "./globals.css";
import "./ditto.css";
import type { ReactNode } from "react";
import { SITE_ORIGIN } from "../lib/site";

export const metadata = {
  "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
  "title": "FramerHub",
  "description": "Our latest updates reflect our commitment to providing you with the most comprehensive and user-friendly template experience possible.",
  "robots": "max-image-preview:large",
  "alternates": {
    "canonical": "/"
  },
  "openGraph": {
    "title": "FramerHub",
    "description": "Our latest updates reflect our commitment to providing you with the most comprehensive and user-friendly template experience possible.",
    "type": "website",
    "url": "/",
    "images": [
      "https://framerusercontent.com/images/M1RxEFBwHjIBZ5tZnKb6nhrRBdw.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "FramerHub",
    "description": "Our latest updates reflect our commitment to providing you with the most comprehensive and user-friendly template experience possible.",
    "images": [
      "https://framerusercontent.com/images/M1RxEFBwHjIBZ5tZnKb6nhrRBdw.jpg"
    ]
  },
  "icons": {
    "icon": [
      {
        "url": "/assets/cloned/images/28467fb69d1e.png",
        "media": "(prefers-color-scheme: light)"
      },
      {
        "url": "/assets/cloned/images/28467fb69d1e.png",
        "media": "(prefers-color-scheme: dark)"
      }
    ]
  }
};

export const viewport = {
  "width": "device-width",
  "initialScale": 1
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="block text-foreground font-body text-xs font-normal not-italic leading-3.5 tracking-normal text-start normal-case whitespace-normal indent-0 bg-background">
        {children}
      </body>
    </html>
  );
}
