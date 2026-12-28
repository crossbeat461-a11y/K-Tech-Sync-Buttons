/** esbuild embeds SVG files as data URLs and Markdown files as text. */
declare module "*.svg" {
  const dataUrl: string;
  export default dataUrl;
}

declare module "*.md" {
  const text: string;
  export default text;
}
