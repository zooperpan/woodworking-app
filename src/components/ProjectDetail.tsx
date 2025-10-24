/**
 * PROJECT DETAIL COMPONENT
 * 
 * Full page layout for displaying a single project.
 * Japanese aesthetic: generous spacing, clear hierarchy, focus on imagery.
 * 
 * LAYOUT STRUCTURE:
 * - Hero section with gallery
 * - Story/narrative section
 * - Technical specifications sidebar
 * - Techniques and metadata
 */

import Link from 'next/link';
import { WoodworkingProject } from '@/types/project';
import ProjectGallery from './ProjectGallery';

/**
 * COMPONENT PROPS
 */
interface ProjectDetailProps {
  project: WoodworkingProject;
}

/**
 * PROJECT DETAIL COMPONENT
 * Server component (default) - no 'use client' needed
 */
export default function ProjectDetail({ project }: ProjectDetailProps) {
  // Format the completion date for display
  const formattedDate = new Date(project.dateCompleted).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-cream">
      
      {/* 
        BACK NAVIGATION
        Fixed position for easy navigation
      */}
      <div className="sticky top-0 z-10 bg-cream/95 backdrop-blur-sm border-b border-sand">
        <div className="content-container py-4">
          <Link 
            href="/"
            className="
              inline-flex 
              items-center 
              gap-2 
              text-warm-gray 
              hover:text-walnut
              transition-smooth
              font-body
            "
          >
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M10 19l-7-7m0 0l7-7m-7 7h18" 
              />
            </svg>
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>

      {/* 
        MAIN CONTENT
        Grid layout: content on left, specs on right
        Stack vertically on mobile, side-by-side on desktop
      */}
      <main className="content-container section-spacing">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          
          {/* 
            LEFT COLUMN: Gallery + Story
            Takes 2/3 width on desktop
          */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* PROJECT TITLE */}
            <header className="space-y-4">
              <h1 className="
                text-5xl 
                md:text-6xl 
                font-serif 
                font-bold 
                text-charcoal
                leading-tight
              ">
                {project.title}
              </h1>
              
              <p className="
                text-xl 
                text-warm-gray
                leading-relaxed
                font-body
              ">
                {project.description}
              </p>
            </header>

            {/* 
              IMAGE GALLERY
              Large, prominent display
            */}
            <ProjectGallery 
              images={project.images} 
              projectTitle={project.title} 
            />

            {/* 
              STORY SECTION
              The narrative heart of the project
              Generous spacing for readability
            */}
            <section className="
              prose 
              prose-lg 
              max-w-none
              bg-white
              p-8
              md:p-12
              rounded-sm
              card-shadow
            ">
              <h2 className="
                text-3xl 
                font-serif 
                font-semibold 
                text-charcoal 
                mb-6
              ">
                The Story
              </h2>
              
              <p className="
                text-charcoal/90
                leading-relaxed
                text-lg
                font-body
              ">
                {project.story}
              </p>
            </section>

            {/* 
              TECHNIQUES SECTION
              Display methods and skills used
            */}
            <section className="space-y-4">
              <h2 className="
                text-2xl 
                font-serif 
                font-semibold 
                text-charcoal
              ">
                Techniques & Methods
              </h2>
              
              <div className="flex flex-wrap gap-3">
                {project.techniques.map((technique) => (
                  <span
                    key={technique}
                    className="
                      px-4 
                      py-2 
                      bg-white 
                      text-walnut
                      rounded-full
                      text-sm
                      font-medium
                      card-shadow
                      font-body
                    "
                  >
                    {technique}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* 
            RIGHT COLUMN: Technical Specifications
            Sticky sidebar on desktop (stays visible while scrolling)
            Takes 1/3 width on desktop
          */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="
              bg-white 
              p-8 
              rounded-sm 
              card-shadow
              space-y-8
            ">
              
              <h2 className="
                text-2xl 
                font-serif 
                font-semibold 
                text-charcoal
                border-b 
                border-sand 
                pb-4
              ">
                Specifications
              </h2>

              {/* 
                SPEC ITEM COMPONENT
                Reusable pattern for each specification
                Uses a function component inline
              */}
              {/* Wood Type */}
              <SpecItem 
                label="Wood Species" 
                value={project.wood} 
              />

              {/* Dimensions */}
              <SpecItem 
                label="Dimensions"
                value={`${project.dimensions.length}" × ${project.dimensions.width}" × ${project.dimensions.height}"`}
                subtitle={`(L × W × H in ${project.dimensions.unit})`}
              />

              {/* Completion Date */}
              <SpecItem 
                label="Completed" 
                value={formattedDate} 
              />

              {/* Time Investment */}
              <SpecItem 
                label="Time Invested" 
                value={`${project.timeInvested} hours`} 
              />

              {/* Difficulty Level */}
              <SpecItem 
                label="Difficulty" 
                value={project.difficulty}
              />

              {/* Visual Divider */}
              <div className="border-t border-sand pt-6">
                <p className="
                  text-sm 
                  text-warm-gray 
                  italic
                  leading-relaxed
                  font-body
                ">
                  Each piece is handcrafted with attention to traditional joinery 
                  and sustainable practices.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

/**
 * SPEC ITEM COMPONENT
 * 
 * Small reusable component for displaying a specification
 * Defined inside the same file since it's only used here
 */
interface SpecItemProps {
  label: string;
  value: string;
  subtitle?: string;  // Optional - the "?" means it might not be provided
}

function SpecItem({ label, value, subtitle }: SpecItemProps) {
  return (
    <div className="space-y-1">
      <dt className="
        text-sm 
        text-warm-gray 
        uppercase 
        tracking-wider
        font-body
      ">
        {label}
      </dt>
      <dd className="
        text-lg 
        font-medium 
        text-charcoal
        font-body
      ">
        {value}
      </dd>
      {/* Conditionally render subtitle if provided */}
      {subtitle && (
        <p className="text-xs text-warm-gray">{subtitle}</p>
      )}
    </div>
  );
}

/**
 * KEY LAYOUT CONCEPTS:
 * 
 * 1. GRID LAYOUT
 *    - grid-cols-1 lg:grid-cols-3 = 1 column mobile, 3 columns desktop
 *    - lg:col-span-2 = take up 2 of 3 columns on large screens
 *    - Responsive without media queries!
 * 
 * 2. STICKY POSITIONING
 *    - sticky top-24 = sticks to top when scrolling
 *    - self-start = aligns to top of grid row
 *    - Great for sidebars that should stay visible
 * 
 * 3. SPACING HIERARCHY
 *    - space-y-12 = vertical spacing between major sections
 *    - space-y-4 = smaller spacing within sections
 *    - Creates visual rhythm and scanability
 * 
 * 4. SEMANTIC HTML
 *    - <main> = primary content
 *    - <aside> = related but separate content
 *    - <header> = introductory content
 *    - <section> = thematic grouping
 *    - <dt>/<dd> = definition list (perfect for specs!)
 * 
 * 5. COMPONENT COMPOSITION
 *    - ProjectDetail uses ProjectGallery
 *    - Reusing components keeps code DRY (Don't Repeat Yourself)
 *    - Each component has one responsibility
 */
