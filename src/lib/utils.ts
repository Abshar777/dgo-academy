import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


 export const detectCountry = async () => {
    try {
      // const res = await fetch("https://ipapi.co/json/");
      // const data = await res.json();
     
      // return data?.country_calling_code || "+971"; // e.g. "IN", "AE"
      return "+971";
    } catch {
      return "+971"; // fallback
    }
  };