import { router } from "expo-router";
import React, { useEffect } from "react";
import { Image, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { splashStyles } from "@/src/screens/splash/splash.styles";

const Splash = () => {
  const scale = useSharedValue(0);

  // logo movement
  const logoTranslateX = useSharedValue(0);

  // text animation
  const textOpacity = useSharedValue(0);
  const textTranslateX = useSharedValue(40);

  useEffect(() => {
    // logo pop
    scale.value = withSpring(1, {
      damping: 12,
      stiffness: 120,
    });

    // move logo left
    logoTranslateX.value = withDelay(
      800,
      withTiming(-55, {
        duration: 500,
      }),
    );

    // text enter
    textOpacity.value = withDelay(
      900,
      withTiming(1, {
        duration: 500,
      }),
    );

    textTranslateX.value = withDelay(
      900,
      withTiming(0, {
        duration: 500,
      }),
    );
    const timer = setTimeout(() => {
      router.replace("/onboarding");
      // Later:
      // router.replace("/(tabs)/home");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateX: logoTranslateX.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateX: textTranslateX.value }],
  }));

  return (
    <View style={splashStyles.container}>
      {/* Logo */}
      <Animated.View
        style={[
          {
            position: "absolute",
          },
          logoStyle,
        ]}
      >
        <View style={splashStyles.logoContainer}>
          <Image
            source={require("@/assets/images/splash-icon.png")}
            style={splashStyles.logo}
            resizeMode="contain"
          />
        </View>
      </Animated.View>

      {/* Text */}
      <Animated.Text
        style={[
          splashStyles.title,
          {
            position: "absolute",
            left: "50%",
            marginLeft: 5,
          },
          textStyle,
        ]}
      >
        JioMart
      </Animated.Text>
    </View>
  );
};

export default Splash;
