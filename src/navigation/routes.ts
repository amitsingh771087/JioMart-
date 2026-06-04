export const Routes = {
  Splash: "/",
  Onboarding: "/onboarding",
  //   Login: "/login",
  //   OTP: "/otp",

  Home: "/(tabs)/home",
  Categories: "/(tabs)/categories",
  BuyAgain: "/(tabs)/buy-again",
  Offers: "/(tabs)/offers",
} as const;

export type AppRoute = (typeof Routes)[keyof typeof Routes];
