import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges class lists and resolves conflicting Tailwind utility classes.
 * Use this instead of template-string concatenation anywhere a
 * component accepts a `className` prop or composes conditional classes.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
