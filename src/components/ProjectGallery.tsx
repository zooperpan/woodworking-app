/**
 * PROJECT GALLERY COMPONENT
 * 
 * Displays multiple project images in an elegant gallery layout.
 * Features large, prominent images with smooth transitions.
 * 
 * KEY CONCEPTS:
 * - State management with useState (React Hook)
 * - Client-side interactivity (this runs in the browser, not the server)
 * - Event handlers (onClick, onKeyDown)
 */

'use client';  // This tells Next.js: "This component needs browser features"

import { useState } from 'react';
import Image from 'next/image';
import { ProjectImage } from '@/types/project';
import { getThumbnailUrl } from '@/lib/images';

/**
 * COMPONENT PROPS
 */
interface ProjectGalleryProps {
  images: ProjectImage[];      // Array of all project images
  projectTitle?: string;        // Optional: Used for alt text accessibility
}

/**
 * PROJECT GALLERY COMPONENT
 * 
 * 'use client' directive means this component uses React hooks and interactivity
 */
export default function ProjectGallery({ images, projectTitle }: ProjectGalleryProps) {
  /**
   * STATE MANAGEMENT with useState
   * 
   * State = data that changes over time (like which image is selected)
   * useState returns [currentValue, functionToUpdateIt]
   * 
   * Example: const [count, setCount] = useState(0);
   *          setCount(5) would make count equal 5
   */
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  // Get the currently displayed image
  const selectedImage = images[selectedIndex];

  /**
   * EVENT HANDLER FUNCTIONS
   * Functions that run when user interacts with the component
   */
  
  // Navigate to next image
  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % images.length);
    // "(prev + 1) % images.length" wraps around to 0 after last image
  };

  // Navigate to previous image
  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
    // "+ images.length" ensures we don't get negative numbers
  };

  // Handle keyboard navigation (accessibility!)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrevious();
  };

  return (
    <div className="space-y-6">
      
      {/* 
        MAIN IMAGE DISPLAY
        Large, prominent hero image
        tabIndex={0} = keyboard focusable (accessibility)
        onKeyDown = responds to arrow keys
      */}
      <div 
        className="
          relative 
          aspect-photo 
          bg-sand 
          overflow-hidden 
          rounded-sm
          card-shadow
        "
        tabIndex={0}
        onKeyDown={handleKeyDown}
        role="img"
        aria-label={selectedImage.alt}
      >
        {/* 
          CURRENT IMAGE
          key={selectedImage.url} forces React to create a new element
          This triggers the fade-in animation on each image change
        */}
        <Image
          key={selectedImage.url}
          src={selectedImage.url}
          alt={selectedImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover animate-fadeIn"
          priority  // Load this image immediately (it's important!)
        />

        {/* 
          NAVIGATION ARROWS
          Only show if there's more than one image
          Conditional rendering with && (AND operator)
        */}
        {images.length > 1 && (
          <>
            {/* PREVIOUS BUTTON */}
            <button
              onClick={handlePrevious}
              className="
                absolute 
                left-4 
                top-1/2 
                -translate-y-1/2
                bg-cream/90 
                hover:bg-cream
                text-charcoal
                p-3 
                rounded-full
                transition-smooth
                card-shadow
                focus:outline-none 
                focus:ring-2 
                focus:ring-walnut
              "
              aria-label="Previous image"
            >
              <svg 
                className="w-6 h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M15 19l-7-7 7-7" 
                />
              </svg>
            </button>

            {/* NEXT BUTTON */}
            <button
              onClick={handleNext}
              className="
                absolute 
                right-4 
                top-1/2 
                -translate-y-1/2
                bg-cream/90 
                hover:bg-cream
                text-charcoal
                p-3 
                rounded-full
                transition-smooth
                card-shadow
                focus:outline-none 
                focus:ring-2 
                focus:ring-walnut
              "
              aria-label="Next image"
            >
              <svg 
                className="w-6 h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M9 5l7 7-7 7" 
                />
              </svg>
            </button>

            {/* IMAGE COUNTER */}
            <div className="
              absolute 
              bottom-4 
              right-4 
              bg-charcoal/80 
              text-cream 
              px-3 
              py-1 
              rounded-full
              text-sm
              font-body
            ">
              {selectedIndex + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {/* 
        THUMBNAIL NAVIGATION
        Small clickable previews of all images
        Grid layout adjusts columns based on screen size
      */}
      {images.length > 1 && (
        <div className="
          grid 
          grid-cols-3 
          md:grid-cols-4 
          lg:grid-cols-6 
          gap-4
        ">
          {/* 
            MAP OVER IMAGES
            For each image, create a thumbnail button
            "index" is the position in the array (0, 1, 2, etc.)
          */}
          {images.map((image, index) => (
            <button
              key={image.url}
              onClick={() => setSelectedIndex(index)}
              className={`
                relative 
                aspect-square 
                overflow-hidden 
                rounded-sm
                transition-smooth
                ${
                  index === selectedIndex
                    ? 'ring-2 ring-walnut opacity-100'  // Currently selected
                    : 'opacity-60 hover:opacity-100'     // Not selected
                }
              `}
              aria-label={`View image ${index + 1}: ${image.alt}`}
            >
              <Image
                src={getThumbnailUrl(image.url)}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 33vw, (max-width: 1200px) 20vw, 15vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* 
        IMAGE CAPTION
        Display the alt text as a visible caption
        Centered, subtle text
      */}
      <p className="
        text-center 
        text-sm 
        text-warmgray 
        italic
        font-body
      ">
        {selectedImage.alt}
      </p>
    </div>
  );
}

/**
 * KEY CONCEPTS EXPLAINED:
 * 
 * 1. 'use client' DIRECTIVE
 *    - Marks component as client-side (runs in browser)
 *    - Needed for useState, event handlers, interactivity
 *    - Without it, components are server-side by default
 * 
 * 2. useState HOOK
 *    - Manages changing data in React
 *    - const [value, setValue] = useState(initialValue)
 *    - Calling setValue triggers re-render with new value
 * 
 * 3. EVENT HANDLERS
 *    - onClick: runs when element is clicked
 *    - onKeyDown: runs when key is pressed
 *    - Functions that respond to user actions
 * 
 * 4. CONDITIONAL RENDERING
 *    - {condition && <Component />} = only show if condition is true
 *    - {condition ? <A /> : <B />} = show A if true, B if false
 * 
 * 5. MAP FOR LISTS
 *    - array.map((item, index) => <Component key={item.id} />)
 *    - Creates an element for each array item
 *    - key prop helps React track which items changed
 * 
 * 6. TEMPLATE LITERALS IN CLASSNAMES
 *    - Use ${} to conditionally add classes
 *    - Enables dynamic styling based on state
 * 
 * 7. ACCESSIBILITY
 *    - aria-label: describes elements for screen readers
 *    - tabIndex: makes elements keyboard focusable
 *    - focus:ring: visual feedback for keyboard users
 */
