import { create } from "zustand";

import { LocationState } from "@/src/types/location.types";

export const useLocationStore = create<LocationState>((set) => ({
  latitude: null,
  longitude: null,

  city: "",
  state: "",
  country: "",
  pincode: "",

  loading: false,
  error: null,

  setLocation: (data) =>
    set((state) => ({
      ...state,
      ...data,
    })),

  clearLocation: () =>
    set({
      latitude: null,
      longitude: null,
      city: "",
      state: "",
      country: "",
      pincode: "",
      error: null,
    }),
}));
