/**
 * ROOT LAYOUT COMPONENT
 * 
 * This wraps your entire app - every page will be inside this layout.
 * Perfect place for fonts, metadata, and elements that appear on all pages.
 */

import type { Metadata } from "next";
import "./globals.css";

/**
 * METADATA
 * This information appears in browser tabs, search results, and social media shares
 */
export const metadata: Metadata = {
  title: "Woodworking Portfolio | Handcrafted Projects",
  description: "A collection of handcrafted woodworking projects showcasing traditional joinery and fine craftsmanship.",
  keywords: ["woodworking", "furniture", "handcrafted", "joinery", "craftsmanship"],
};

/**
 * ROOT LAYOUT COMPONENT
 * 
 * The <html> and <body> tags go here (not in individual pages)
 * "children" is a special prop that represents the page content
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 
        BODY ELEMENT
        Classes applied here affect the entire app
        Fonts are now loaded via @import in globals.css
      */}
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
