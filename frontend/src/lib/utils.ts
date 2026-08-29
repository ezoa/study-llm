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
    const finalUrl = url.replace("minio:9000", "https://minio.baracah.com" )
    return finalUrl
  } 
  return "http://"+url
}




export function formatPrice(value?:number) {
	if (!value) {
		value = 0;
	}
	 return new Intl.NumberFormat('fr-FR', {
		style: 'currency',
		currency: 'XOF',
		minimumFractionDigits: 0,
	  }).format(value);
}


export function toBase64Unicode(str: string): string {
  const utf8Bytes = new TextEncoder().encode(str);
  return btoa(String.fromCharCode(...utf8Bytes));
}


export function fromBase64Unicode(base64: string): string {
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}