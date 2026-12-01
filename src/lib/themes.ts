export const themes = [
  { id: "effect", name: "Effect", swatch: "#18181a" },
  { id: "cornflower", name: "Cornflower", swatch: "#8b9fe8" },
  { id: "sage", name: "Sage", swatch: "#6f8f7a" },
  { id: "ember", name: "Ember", swatch: "#d9773f" },
  { id: "neutral", name: "Neutral", swatch: "hsl(0 0% 9%)" },
  { id: "zinc", name: "Zinc", swatch: "hsl(240 5.9% 10%)" },
  { id: "stone", name: "Stone", swatch: "hsl(24 9.8% 10%)" },
  { id: "gray", name: "Gray", swatch: "hsl(220.9 39.3% 11%)" },
  { id: "slate", name: "Slate", swatch: "hsl(222.2 47.4% 11.2%)" },
  { id: "red", name: "Red", swatch: "hsl(0 72.2% 50.6%)" },
  { id: "rose", name: "Rose", swatch: "hsl(346.8 77.2% 49.8%)" },
  { id: "orange", name: "Orange", swatch: "hsl(24.6 95% 53.1%)" },
  { id: "green", name: "Green", swatch: "hsl(142.1 76.2% 36.3%)" },
  { id: "blue", name: "Blue", swatch: "hsl(221.2 83.2% 53.3%)" },
  { id: "yellow", name: "Yellow", swatch: "hsl(47.9 95.8% 53.1%)" },
  { id: "violet", name: "Violet", swatch: "hsl(262.1 83.3% 57.8%)" }
] as const

export type ThemeId = (typeof themes)[number]["id"]
