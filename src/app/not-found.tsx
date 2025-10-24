/**
 * CUSTOM 404 NOT FOUND PAGE
 * 
 * This page displays when a user visits a URL that doesn't exist.
 * Located at: src/app/not-found.tsx
 * 
 * Next.js automatically shows this when:
 * - A dynamic route returns notFound()
 * - User navigates to non-existent page
 */

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="
      min-h-screen 
      bg-cream 
      flex 
      items-center 
      justify-center
      px-4
    ">
      <div className="
        text-center 
        space-y-8 
        max-w-2xl
      ">
        
        {/* ERROR CODE */}
        <div className="space-y-2">
          <h1 className="
            text-9xl 
            font-serif 
            font-bold 
            text-sand
          ">
            404
          </h1>
          
          <h2 className="
            text-3xl 
            md:text-4xl 
            font-serif 
            font-semibold 
            text-charcoal
          ">
            Project Not Found
          </h2>
        </div>

        {/* ERROR MESSAGE */}
        <p className="
          text-lg 
          text-warm-gray 
          leading-relaxed
          font-body
        ">
          The project you&apos;re looking for doesn&apos;t exist or may have been moved.
          Like a piece of wood with a knot in the wrong place, sometimes things
          just don&apos;t work out as planned.
        </p>

        {/* NAVIGATION */}
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/"
            className="
              bg-walnut 
              hover:bg-walnut/90
              text-cream 
              font-semibold 
              py-3 
              px-8 
              rounded-sm
              transition-smooth
              card-shadow
              font-body
            "
          >
            Back to Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
