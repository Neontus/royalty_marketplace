export const accentColors = {
  electricBlue: "#0080FF",
  neonPink: "#FF0080",
  limeGreen: "#80FF00",
} as const

// Utility to get random accent color
export const getRandomAccentColor = () => {
  const colors = Object.values(accentColors)
  return colors[Math.floor(Math.random() * colors.length)]
}

// Color mappings for different elements
export const colorMappings = {
  primary: accentColors.electricBlue,
  secondary: accentColors.neonPink,
  accent: accentColors.limeGreen,
} as const
