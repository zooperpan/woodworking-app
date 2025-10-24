/**
 * DYNAMIC PROJECT PAGE
 * 
 * This file creates pages for individual projects dynamically.
 * 
 * FILE LOCATION: src/app/projects/[id]/page.tsx
 * 
 * NEXT.JS ROUTING CONCEPTS:
 * - Folders in src/app/ become URL routes
 * - [id] = dynamic segment (matches any value)
 * - Example: /projects/oak-dining-table-2024 matches this route
 * - The "id" part comes from the folder name [id]
 * 
 * URL STRUCTURE:
 * /projects/oak-dining-table-2024
 * └─ projects = folder name
 *    └─ [id] = dynamic parameter (oak-dining-table-2024)
 *       └─ page.tsx = this file
 */

import { notFound } from 'next/navigation';
import ProjectDetail from '@/components/ProjectDetail';
import { getProjectById, getAllProjects } from '@/lib/projects';

/**
 * PAGE PROPS
 * 
 * Next.js automatically passes "params" to page components
 * params.id will be the value from the URL (e.g., "oak-dining-table-2024")
 */
interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

/**
 * PROJECT PAGE COMPONENT
 * 
 * Server Component that displays a single project
 * Fetches data based on the URL parameter
 */
export default async function ProjectPage({ params }: PageProps) {
  // Await the params (Next.js 15+ requirement)
  const { id } = await params;
  
  /**
   * DATA FETCHING
   * Use the id from URL to find the specific project
   */
  const project = getProjectById(id);

  /**
   * 404 HANDLING
   * If project doesn't exist, show Next.js 404 page
   * notFound() is a special Next.js function
   */
  if (!project) {
    notFound();
  }

  /**
   * RENDER PROJECT DETAIL
   * Pass the project data to our ProjectDetail component
   */
  return <ProjectDetail project={project} />;
}

/**
 * GENERATE STATIC PARAMS (Optional but Recommended)
 * 
 * This function tells Next.js which project pages to pre-build at build time.
 * Without it, pages are generated on-demand (slower first load).
 * With it, all project pages are ready instantly!
 * 
 * STATIC SITE GENERATION (SSG):
 * - Runs at build time (npm run build)
 * - Creates HTML files for each project
 * - Super fast - just serving static HTML
 * - Perfect for content that doesn't change often
 */
export async function generateStaticParams() {
  // Get all projects
  const projects = getAllProjects();
  
  /**
   * Return array of params for each project
   * Each object in array becomes a pre-built page
   * 
   * Example output:
   * [
   *   { id: 'oak-dining-table-2024' },
   *   { id: 'walnut-jewelry-box-2024' },
   *   { id: 'cherry-bookshelf-2024' }
   * ]
   */
  return projects.map((project) => ({
    id: project.id,
  }));
}

/**
 * GENERATE METADATA (SEO & Social Sharing)
 * 
 * Creates dynamic meta tags for each project page
 * Shows up in:
 * - Browser tabs (title)
 * - Search results (title + description)
 * - Social media shares (Open Graph)
 */
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  // Fallback if project not found
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | Woodworking Portfolio`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'article',
      // You can add images here once you have actual project photos
      // images: [{ url: getPrimaryImage(project) }],
    },
  };
}

/**
 * KEY CONCEPTS EXPLAINED:
 * 
 * 1. DYNAMIC ROUTES [id]
 *    - Folder with square brackets = dynamic parameter
 *    - [id] matches any URL segment
 *    - [slug], [postId], etc. are other common names
 *    - Value available in params.id
 * 
 * 2. PARAMS IN NEXT.JS 15+
 *    - params is now a Promise (async)
 *    - Must await it: const { id } = await params;
 *    - This enables better streaming and performance
 * 
 * 3. notFound() FUNCTION
 *    - Built-in Next.js function
 *    - Triggers 404 page (you can customize at app/not-found.tsx)
 *    - Better UX than showing broken page
 * 
 * 4. generateStaticParams()
 *    - Pre-generates pages at build time
 *    - Returns array of parameter objects
 *    - Enables Static Site Generation (SSG)
 *    - Pages load instantly (no server processing)
 * 
 * 5. generateMetadata()
 *    - Dynamic meta tags per page
 *    - SEO optimization
 *    - Social media previews
 *    - Must be exported from page.tsx
 * 
 * 6. SERVER COMPONENTS
 *    - This entire component runs on server
 *    - Can access file system directly
 *    - No useState, useEffect needed
 *    - Simpler code, better performance
 * 
 * ROUTING EXAMPLE:
 * 
 * URL: /projects/oak-dining-table-2024
 * 
 * 1. Next.js matches route: app/projects/[id]/page.tsx
 * 2. Extracts params: { id: 'oak-dining-table-2024' }
 * 3. Passes to component as props
 * 4. Component fetches project data
 * 5. Renders ProjectDetail component
 * 6. Returns HTML to browser
 */
