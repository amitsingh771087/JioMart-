import { Tabs } from "expo-router";

import AppIcon from "@/src/components/ui/AppIcon/AppIcon";
import { Colors } from "@/src/constants";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.tabActive,
        tabBarInactiveTintColor: Colors.tabInactive,

        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",

          tabBarIcon: ({ focused, color, size }) => (
            <AppIcon
              name={focused ? "home" : "home-outline"}
              size="md"
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="categories"
        options={{
          title: "Categories",

          tabBarIcon: ({ focused, color, size }) => (
            <AppIcon
              name={focused ? "grid" : "grid-outline"}
              size="md"
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="buy-again"
        options={{
          title: "Buy Again",

          tabBarIcon: ({ focused, color, size }) => (
            <AppIcon
              name={focused ? "reload" : "reload-outline"}
              size="md"
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="offers"
        options={{
          title: "Offers",

          tabBarIcon: ({ focused, color, size }) => (
            <AppIcon
              name={focused ? "pricetag" : "pricetag-outline"}
              size="md"
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
