/**
 * TYPE DEFINITIONS FOR WOODWORKING PROJECTS
 * 
 * TypeScript "types" are like blueprints that describe the shape of your data.
 * They help catch errors early and make your code self-documenting.
 */

/**
 * Dimensions interface
 * An "interface" defines the structure of an object - what properties it must have
 */
export interface Dimensions {
  length: number;      // Length of the project
  width: number;       // Width of the project
  height: number;      // Height of the project
  unit: string;        // Measurement unit (e.g., "inches", "cm")
}

/**
 * ProjectImage interface
 * Represents a single image in the project gallery
 */
export interface ProjectImage {
  url: string;         // Path to the image file (e.g., "/images/table.jpg")
  alt: string;         // Alternative text - describes the image for accessibility
  isPrimary: boolean;  // true = main hero image, false = additional gallery images
}

/**
 * WoodworkingProject interface
 * The main structure that defines everything about a woodworking project
 */
export interface WoodworkingProject {
  // IDENTIFICATION
  id: string;                    // Unique identifier (like a project's fingerprint)
  title: string;                 // Project name displayed to users
  
  // DESCRIPTION
  description: string;           // Short summary of the project
  story: string;                 // Longer narrative about inspiration, process, challenges
  
  // MATERIALS & SPECIFICATIONS
  wood: string;                  // Type of wood used (e.g., "Oak", "Walnut")
  dimensions: Dimensions;        // Physical measurements of the finished piece
  
  // TECHNIQUES & SKILLS
  techniques: string[];          // Array (list) of woodworking methods used
                                 // The "[]" means this is an array/list
  
  // TIMELINE & DIFFICULTY
  dateCompleted: string;         // When finished, in ISO format: "YYYY-MM-DD"
  timeInvested: number;          // Hours spent on the project
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
                                 // The "|" means "or" - must be one of these three values
  
  // VISUAL MEDIA
  images: ProjectImage[];        // Array of project photos
                                 // "ProjectImage[]" means a list of image objects
}

/**
 * ProjectsData interface
 * The top-level structure of our JSON file
 */
export interface ProjectsData {
  projects: WoodworkingProject[];  // An array containing all your projects
}

/**
 * HOW TO USE THESE TYPES:
 * 
 * 1. Import them in other files:
 *    import { WoodworkingProject } from './types/project'
 * 
 * 2. TypeScript will check that your data matches:
 *    const project: WoodworkingProject = { ... }
 * 
 * 3. You get autocomplete and error checking in VS Code!
 */
