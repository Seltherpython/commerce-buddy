import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function cleanAIOutput(text: string): string[] {
  if (!text) return [];
  // Remove markdown headers, bolding, code ticks
  return text
    .split('\n')
    .map(line => line.replace(/^[-*•]\s*/, '').replace(/[*#`]/g, '').trim())
    .filter(line => line.length > 0);
}
