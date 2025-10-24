import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 
    Static Export Configuration
    This tells Next.js to generate a fully static site (HTML files)
    Perfect for hosting on Netlify, Vercel, GitHub Pages, etc.
  */
  output: 'export',
  
  /*
    Image Configuration
    unoptimized: true disables Next.js image optimization
    Required for static export since optimization needs a server
  */
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
