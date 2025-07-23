import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const generateFakeWalletAddress = () => {
    const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '0x';
    for (let i = 0; i < 40; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

export const generateFakeTxHash = () => {
    const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '0x';
    for (let i = 0; i < 64; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}
