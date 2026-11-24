// Add a numbered image (1.webp ... 10.webp) to ./skins/ to dress that level.
const skins = import.meta.glob("./skins/*.webp", { eager: true, import: "default" });

export const levels = [
  [17, "#ffc793"], [21, "#a6e2cf"], [26, "#d0c3ef"], [32, "#f3a6ac"],
  [38, "#f5da84"], [45, "#a9cbec"], [53, "#b5d586"], [62, "#edae8f"],
  [72, "#a5c6c0"], [83, "#e9b6d7"],
].map(([radius, color], index) => ({
  radius, color, image: skins[`./skins/${index + 1}.webp`] || "",
}));
