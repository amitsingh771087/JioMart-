import { create } from "zustand";

export type DeliveryMode = "quick" | "shopAll";

interface DeliveryStore {
  mode: DeliveryMode;

  setMode: (mode: DeliveryMode) => void;

  isQuick: boolean;
}

export const useDeliveryStore = create<DeliveryStore>((set) => ({
  mode: "quick",

  isQuick: true,

  setMode: (mode) =>
    set({
      mode,
      isQuick: mode === "quick",
    }),
}));
