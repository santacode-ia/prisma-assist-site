/// <reference types="vite/client" />

declare module '*.md' {
  export const meta: Record<string, string>;
  export const html: string;
  export const words: number;
}
