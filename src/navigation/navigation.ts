import { router } from "expo-router";

import { AppRoute } from "./routes";

export const Navigation = {
  push: (route: AppRoute) => {
    router.push(route);
  },

  replace: (route: AppRoute) => {
    router.replace(route);
  },

  back: () => {
    router.back();
  },

  dismiss: () => {
    router.dismiss();
  },
};
