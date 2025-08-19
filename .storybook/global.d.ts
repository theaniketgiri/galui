// Type declarations for Node.js globals in Storybook context
declare const __dirname: string;
declare const require: {
  (id: string): any;
  resolve(id: string): string;
};

declare module 'path' {
  export function resolve(...paths: string[]): string;
  export function dirname(path: string): string;
  export function join(...paths: string[]): string;
}