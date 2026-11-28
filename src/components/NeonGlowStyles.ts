export const colors = {
  goldPrimary: "#ffd700",
  goldGlow: "#ffb700",
  goldDark: "#b8860b",
  cyanGlow: "#00f0ff",
  cyanLine: "#38bdf8",
  pinkGlow: "#f43f5e",
  bgDark: "#0c0d10",
  cardBg: "rgba(15, 17, 23, 0.88)",
  cardBorder: "rgba(255, 215, 0, 0.4)",
};

export const glowFilter = (color: string, intensity: number = 10) => ({
  filter: `drop-shadow(0 0 ${intensity / 2}px ${color}) drop-shadow(0 0 ${intensity}px ${color}) drop-shadow(0 0 ${intensity * 1.8}px ${color})`,
});

export const textGlowStyle = (color: string = colors.goldPrimary) => ({
  textShadow: `0 0 10px ${color}, 0 0 25px ${color}, 0 2px 4px rgba(0,0,0,0.9)`,
});

export const glassCardStyle: React.CSSProperties = {
  background: "rgba(16, 20, 28, 0.85)",
  backdropFilter: "blur(12px)",
  border: "1.5px solid rgba(255, 215, 0, 0.5)",
  borderRadius: 14,
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.6), 0 0 15px rgba(255, 215, 0, 0.25)",
};
