// figlet ships each importable font as a JS module exporting the raw FLF string.
declare module "figlet/importable-fonts/*" {
  const font: string;
  export default font;
}
