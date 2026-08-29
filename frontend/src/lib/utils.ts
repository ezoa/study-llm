import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}



export function debounce<T extends (...args: any[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;

  return function (this: any, ...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}




export function imgReplace(url?:string) : string {
  if (!url) {
    return "https://placehold.co/600x400.png"
  }
  if (url.includes("minio:9000")) {
    let finalUrl = url.replace("minio:9000", "https://minio.baracah.com" )
    return finalUrl
  } 
  return "http://"+url
}