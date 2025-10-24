/**
 * PROJECT DATA UTILITIES
 * 
 * This file contains helper functions for working with your woodworking projects.
 * Think of it as a toolbox of functions you can reuse throughout your app.
 */

import { WoodworkingProject, ProjectsData } from '@/types/project';
import projectsData from '@/data/projects.json';

/**
 * Get all projects
 * 
 * CONCEPT: This is a simple function that returns all your projects.
 * "export" means other files can import and use this function.
 */
export function getAllProjects(): WoodworkingProject[] {
  // Cast the imported JSON to our TypeScript type
  // "as ProjectsData" tells TypeScript what shape this data has
  return (projectsData as ProjectsData).projects;
}

/**
 * Get a single project by ID
 * 
 * CONCEPT: Functions can take "parameters" (inputs) and return results.
 * The "?" after WoodworkingProject means it might return undefined if not found.
 */
export function getProjectById(id: string): WoodworkingProject | undefined {
  const projects = getAllProjects();
  
  // "find" is an array method that searches for the first item matching a condition
  // "project => project.id === id" is an arrow function that checks each project
  return projects.find(project => project.id === id);
}

/**
 * Get projects sorted by date (newest first)
 * 
 * CONCEPT: We transform data before displaying it
 */
export function getProjectsByDate(): WoodworkingProject[] {
  const projects = getAllProjects();
  
  // "sort" arranges items in order
  // "new Date()" converts strings like "2024-09-15" to date objects we can compare
  // "b - a" means newest first (reverse chronological order)
  return projects.sort((a, b) => {
    return new Date(b.dateCompleted).getTime() - new Date(a.dateCompleted).getTime();
  });
}

/**
 * Get projects by wood type
 * 
 * CONCEPT: Filtering data to show only what matches certain criteria
 */
export function getProjectsByWood(woodType: string): WoodworkingProject[] {
  const projects = getAllProjects();
  
  // "filter" creates a new array with only items that pass the test
  return projects.filter(project => 
    project.wood.toLowerCase() === woodType.toLowerCase()
  );
}

/**
 * Get the primary image for a project
 * 
 * CONCEPT: Extract specific information from nested data
 */
export function getPrimaryImage(project: WoodworkingProject): string {
  // Find the image marked as primary
  const primaryImage = project.images.find(img => img.isPrimary);
  
  // Return its URL, or the first image if no primary is set
  // "??" means "if the left side is null/undefined, use the right side"
  return primaryImage?.url ?? project.images[0]?.url ?? '/images/placeholder.jpg';
}

/**
 * Get unique wood types used across all projects
 * 
 * CONCEPT: Extracting unique values for filtering/navigation
 */
export function getUniqueWoodTypes(): string[] {
  const projects = getAllProjects();
  
  // "map" transforms each project into just its wood type
  const allWoodTypes = projects.map(project => project.wood);
  
  // "Set" removes duplicates, then we convert back to an array with "Array.from"
  return Array.from(new Set(allWoodTypes));
}

/**
 * Calculate total hours across all projects
 * 
 * CONCEPT: Aggregating data (combining multiple values into one)
 */
export function getTotalHoursInvested(): number {
  const projects = getAllProjects();
  
  // "reduce" combines all values into a single result
  // Start with 0, add each project's timeInvested
  return projects.reduce((total, project) => total + project.timeInvested, 0);
}

/**
 * KEY JAVASCRIPT/TYPESCRIPT CONCEPTS USED HERE:
 * 
 * 1. FUNCTIONS: Reusable blocks of code that do specific tasks
 * 2. ARRAY METHODS: map, filter, find, sort, reduce - powerful tools for data
 * 3. TYPES: TypeScript ensures we don't make mistakes with our data
 * 4. ARROW FUNCTIONS: Shorter syntax for functions: (param) => result
 * 5. OPTIONAL CHAINING: The "?" operator safely accesses nested properties
 * 6. NULLISH COALESCING: The "??" operator provides fallback values
 */
