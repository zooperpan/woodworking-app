/**
 * HOMEPAGE COMPONENT
 * 
 * The main landing page displaying all woodworking projects in a grid.
 * Features: Hero header, project grid, Japanese/Western aesthetic.
 * 
 * KEY CONCEPTS:
 * - Server Component (default in Next.js App Router)
 * - Data fetching happens on the server
 * - Component returns JSX that becomes HTML
 */

import ProjectCard from '@/components/ProjectCard';
import { getAllProjects, getTotalHoursInvested } from '@/lib/projects';

/**
 * HOME COMPONENT
 * 
 * This is a SERVER COMPONENT (no 'use client' directive)
 * - Runs on the server during build or request
 * - Can directly access files, databases, APIs
 * - Sends only HTML to browser (fast!)
 * - No JavaScript shipped for this component
 */
export default function Home() {
  /**
   * DATA FETCHING
   * Call our utility functions to get project data
   * This runs on the SERVER, not in the browser
   */
  const projects = getAllProjects();
  const totalHours = getTotalHoursInvested();

  return (
    <div className="min-h-screen bg-cream">
      
      {/* 
        HERO SECTION
        Large, elegant introduction with generous spacing
        Japanese ma (negative space) philosophy
      */}
      <header className="
        bg-gradient-to-b 
        from-sand 
        to-cream
        border-b 
        border-warm-gray/20
      ">
        <div className="content-container section-spacing">
          
          {/* MAIN HEADING */}
          <div className="max-w-3xl space-y-6">
            <h1 className="
              text-6xl 
              md:text-7xl 
              lg:text-8xl 
              font-serif 
              font-bold 
              text-charcoal
              leading-tight
            ">
              Handcrafted<br />Woodwork
            </h1>
            
            {/* SUBTITLE */}
            <p className="
              text-xl 
              md:text-2xl 
              text-warm-gray 
              leading-relaxed
              font-body
            ">
              A collection of furniture and objects crafted with traditional 
              joinery techniques, celebrating the natural beauty of wood.
            </p>

            {/* 
              STATS ROW
              Small metadata about the portfolio
              flex-wrap makes it stack on mobile
            */}
            <div className="
              flex 
              flex-wrap 
              gap-8 
              pt-4 
              text-sm 
              text-warm-gray
              font-body
            ">
              <div>
                <span className="block text-3xl font-serif font-semibold text-charcoal">
                  {projects.length}
                </span>
                <span>Projects</span>
              </div>
              <div>
                <span className="block text-3xl font-serif font-semibold text-charcoal">
                  {totalHours}
                </span>
                <span>Hours Invested</span>
              </div>
              <div>
                <span className="block text-3xl font-serif font-semibold text-charcoal">
                  2024
                </span>
                <span>Active Year</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 
        PROJECTS GRID SECTION
        Main content area displaying all projects
      */}
      <main className="content-container section-spacing">
        
        {/* SECTION HEADER */}
        <div className="mb-12">
          <h2 className="
            text-4xl 
            font-serif 
            font-semibold 
            text-charcoal 
            mb-4
          ">
            Recent Work
          </h2>
          <p className="
            text-lg 
            text-warm-gray
            font-body
          ">
            Explore the projects, from intricate boxes to full furniture pieces.
          </p>
        </div>

        {/* 
          PROJECT GRID
          
          CSS GRID LAYOUT:
          - grid-cols-1 = 1 column on mobile (phones)
          - md:grid-cols-2 = 2 columns on medium screens (tablets)
          - lg:grid-cols-3 = 3 columns on large screens (desktops)
          - gap-8 = 32px spacing between cards
          
          MAP FUNCTION:
          - projects.map() loops through each project
          - Returns a ProjectCard component for each one
          - key={project.id} helps React track which cards changed
        */}
        <div className="
          grid 
          grid-cols-1 
          md:grid-cols-2 
          lg:grid-cols-3 
          gap-8
        ">
          {projects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
            />
          ))}
        </div>

        {/* 
          EMPTY STATE
          Only shows if there are no projects
          Conditional rendering with && (AND operator)
        */}
        {projects.length === 0 && (
          <div className="
            text-center 
            py-24 
            text-warm-gray
          ">
            <p className="text-xl font-body">
              No projects yet. Check back soon!
            </p>
          </div>
        )}
      </main>

      {/* 
        FOOTER
        Simple, minimal footer with spacing
      */}
      <footer className="
        border-t 
        border-warm-gray/20 
        mt-24
      ">
        <div className="
          content-container 
          py-12 
          text-center 
          text-warm-gray
        ">
          <p className="font-body">
            Handcrafted with care © 2024
          </p>
        </div>
      </footer>
    </div>
  );
}

/**
 * KEY CONCEPTS IN THIS FILE:
 * 
 * 1. SERVER COMPONENTS (Next.js 13+ App Router)
 *    - Components without 'use client' are server components
 *    - Run on server, not browser
 *    - Can access databases, file system, APIs directly
 *    - Better performance (less JavaScript sent to browser)
 * 
 * 2. DATA FETCHING IN SERVER COMPONENTS
 *    - Just call functions directly (no useEffect needed!)
 *    - Data is fetched at build time or request time
 *    - No loading states needed for initial render
 * 
 * 3. RESPONSIVE DESIGN WITH TAILWIND
 *    - No breakpoint: applies to all sizes
 *    - md: applies to medium screens (768px) and up
 *    - lg: applies to large screens (1024px) and up
 *    - xl: applies to extra large screens (1280px) and up
 * 
 * 4. COMPONENT COMPOSITION
 *    - Home component uses ProjectCard components
 *    - Each ProjectCard is independent and reusable
 *    - Data flows down via props (one-way data flow)
 * 
 * 5. MAP FOR RENDERING LISTS
 *    - array.map((item) => <Component key={item.id} />)
 *    - Creates a component for each array item
 *    - key prop must be unique and stable
 * 
 * 6. CONDITIONAL RENDERING
 *    - {condition && <Element />} = show only if true
 *    - Used for empty state and responsive elements
 * 
 * 7. CSS GRID
 *    - Modern layout system for 2D layouts
 *    - grid-cols-X = number of columns
 *    - gap-X = spacing between grid items
 *    - Automatically wraps to new rows
 */
