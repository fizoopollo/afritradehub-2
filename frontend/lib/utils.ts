import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { StaticImageData } from "next/image";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Use with `<img src={...}>` when the source may be a Next static import. */
export function toImageSrc(source: string | StaticImageData): string {
  return typeof source === "string" ? source : source.src;
}
