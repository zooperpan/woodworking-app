/**
 * PROJECT CARD COMPONENT
 * 
 * A beautiful card that displays a single project in a grid.
 * Emphasizes the primary image with minimal, elegant text.
 * 
 * KEY CONCEPTS:
 * - This is a React component that receives "props" (properties/inputs)
 * - Props make components reusable - same component, different data
 * - We use TypeScript to specify what props are required
 */

import Image from 'next/image';
import Link from 'next/link';
import { WoodworkingProject } from '@/types/project';
import { getPrimaryImage } from '@/lib/projects';
import { getThumbnailUrl } from '@/lib/images';

/**
 * COMPONENT PROPS
 * Define what data this component needs to work
 */
interface ProjectCardProps {
  project: WoodworkingProject;  // The project data to display
}

/**
 * PROJECT CARD COMPONENT
 * 
 * DESTRUCTURING: { project } extracts the project from props
 * Same as: function ProjectCard(props) { const project = props.project; }
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  // Get the primary image for this project (the smaller thumbnail is plenty for a card)
  const imageUrl = getThumbnailUrl(getPrimaryImage(project));
  
  return (
    /**
     * LINK COMPONENT (from Next.js)
     * Creates a link that navigates without page reload (fast!)
     * href="/projects/[id]" will become "/projects/oak-dining-table-2024"
     */
    <Link 
      href={`/projects/${project.id}`}
      className="group block"  /* "group" lets child elements respond to hover */
    >
      {/* 
        CARD CONTAINER
        Japanese aesthetic: generous space, clean lines, subtle shadows
      */}
      <article className="
        overflow-hidden 
        bg-cream 
        transition-smooth 
        hover:shadow-xl
        card-shadow
      ">
        
        {/* 
          IMAGE CONTAINER
          aspect-photo = 4:3 ratio for consistent layout
          overflow-hidden = crops image to container
          relative = needed for Next.js Image component
        */}
        <div className="
          relative 
          aspect-photo 
          overflow-hidden 
          bg-sand
        ">
          {/**
           * NEXT.JS IMAGE COMPONENT
           * 
           * Automatic optimization: resizes, compresses, lazy loads
           * fill = image fills the container
           * sizes = tells browser what size to load (performance!)
           * 
           * HOVER EFFECT: group-hover:scale-105 = zooms in slightly on hover
           */}
          <Image
            src={imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="
              object-cover 
              transition-smooth 
              group-hover:scale-105
            "
          />
        </div>

        {/* 
          CONTENT SECTION
          Generous padding for breathing room (ma - negative space)
        */}
        <div className="p-6 space-y-3">
          
          {/* 
            PROJECT TITLE
            Crimson Pro serif font for elegance
            group-hover:text-walnut = color change on hover
          */}
          <h3 className="
            text-2xl 
            font-serif 
            font-semibold 
            text-charcoal
            group-hover:text-walnut
            transition-smooth
          ">
            {project.title}
          </h3>

          {/* 
            WOOD TYPE & DATE
            Small, subtle metadata using warmgray
            flex = horizontal layout, gap = spacing between items
          */}
          <div className="
            flex 
            items-center 
            gap-3 
            text-sm 
            text-warmgray
            font-body
          ">
            <span className="font-medium">{project.wood}</span>
            <span className="text-xs">•</span>
            <time dateTime={project.dateCompleted}>
              {new Date(project.dateCompleted).getFullYear()}
            </time>
          </div>

          {/* 
            DESCRIPTION
            Line clamp limits to 2 lines with ellipsis (...)
            Prevents cards from having different heights
          */}
          <p className="
            text-charcoal/80
            line-clamp-2
            leading-relaxed
          ">
            {project.description}
          </p>

          {/* 
            TECHNIQUES BADGES (optional display)
            Hidden on mobile (md:flex), shown on tablet+
          */}
          <div className="
            hidden 
            md:flex 
            flex-wrap 
            gap-2 
            pt-2
          ">
            {project.techniques.slice(0, 3).map((technique) => (
              <span
                key={technique}
                className="
                  text-xs 
                  px-3 
                  py-1 
                  bg-sand 
                  text-warmgray
                  rounded-full
                  font-body
                "
              >
                {technique}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}

/**
 * KEY REACT CONCEPTS USED:
 * 
 * 1. PROPS: Data passed into components ({ project })
 * 2. DESTRUCTURING: Extracting values from objects
 * 3. TEMPLATE LITERALS: `string ${variable}` for dynamic strings
 * 4. MAP: Array method to render lists (techniques badges)
 * 5. CONDITIONAL RENDERING: hidden md:flex = responsive visibility
 * 
 * KEY CSS CONCEPTS:
 * 
 * 1. FLEXBOX: flex, items-center, gap for layouts
 * 2. GRID: (used in parent to arrange cards)
 * 3. TRANSITIONS: smooth animations on hover
 * 4. GROUP HOVER: parent hover affects children
 * 5. RESPONSIVE: md: prefix = "on medium screens and up"
 */
