import { Colors } from "./colors";
export const Gradients = {
  profileHeader: {
    colors: ["#87CEEB", "#4DA6D4", "#2196A8"],
    start: { x: 0, y: 0 },
    end: { x: 0.3, y: 1 },
  },

  onboardingTop: {
    colors: ["#0D3D4D", "#0D4A5C", "#0E5870"],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  faydaMeter: {
    colors: ["#1A7FA0", "#1A6E82"],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },

  primaryButton: {
    colors: ["#1A7FA0", "#1A6E82"],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },

  splash: {
    colors: ["#E31E24", "#B71C1C"],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  quickHeader: {
    colors: [Colors.quickPrimary, Colors.quickSecondary, Colors.quickDark],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  shopHeader: {
    colors: [Colors.shopPrimary, Colors.shopSecondary, Colors.shopDark],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },
} as const;
