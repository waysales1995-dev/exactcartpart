/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { shop: { canvas: "#F5F6F2", ink: "#141815", muted: "#4B554E", line: "#D2D5CE", green: "#166534", amber: "#D97706", dark: "#121614" } }, fontFamily: { mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"] } } },
  plugins: [],
};
