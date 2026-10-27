// Utility shadcn: unisce classi Tailwind risolvendo i conflitti (usata dai componenti in src/components/ui)
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
