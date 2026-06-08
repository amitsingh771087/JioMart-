import { router } from "expo-router";
import React, { useCallback, useState } from "react";
import { View } from "react-native";

import AppText from "@/src/components/ui/AppText/AppText";
import { Colors } from "@/src/constants";

import AppBottomSheet from "@/src/components/ui/AppBottomSheet/AppBottomSheet";
import AppButton from "@/src/components/ui/AppButton/AppButton";
import AppIcon from "@/src/components/ui/AppIcon/AppIcon";
import { Navigation } from "@/src/navigation/navigation";
import { Routes } from "@/src/navigation/routes";

import { useLocation } from "@/src/hooks/useLocation";

import { onboardingStyles } from "./onboarding.styles";

const Onboarding = () => {
  const [showSheet, setShowSheet] = useState(true);
  const handleContinue = () => {
    router.push("/home");
  };

  const handleSheetChanges = useCallback((index: number) => {
    console.log("handleSheetChanges", index);
  }, []);

  const { requestLocation, loading } = useLocation();

  return (
    <View style={onboardingStyles.container}>
      {/* Top Section */}
      <View style={onboardingStyles.topSection}>
        <AppText variant="h2" center color={Colors.white}>
          Search your location...
        </AppText>

        <AppText variant="h6" center color={Colors.white}>
          Smarter shopping starts Here
        </AppText>
      </View>

      <AppBottomSheet
        visible={showSheet}
        onClose={() => setShowSheet(false)}
        height="60%"
      >
        <View style={onboardingStyles.bottomSheetContent}>
          <AppText variant="h2" style={onboardingStyles.title}>
            Allow Access
          </AppText>

          <AppText variant="h6" style={onboardingStyles.description}>
            Personalise your shopping experience by allowing recommended
            permissions. Would you like to proceed?
          </AppText>

          <View style={onboardingStyles.permissionRow}>
            <View style={onboardingStyles.permissionIconContainer}>
              <AppIcon name="location" size="lg" color={Colors.teal} />
            </View>

            <View style={onboardingStyles.permissionContent}>
              <AppText variant="h4" style={onboardingStyles.permissionTitle}>
                Allow Location Access
              </AppText>

              <AppText
                variant="h6"
                style={onboardingStyles.permissionDescription}
                numberOfLines={2}
              >
                Stay updated on location-based offers and product availability
              </AppText>
            </View>
          </View>

          <View style={onboardingStyles.buttonContainer}>
            <AppButton
              title="Continue"
              loading={loading}
              onPress={async () => {
                const location = await requestLocation();

                if (location) {
                  Navigation.replace("/(tabs)/home");
                }
              }}
            />

            <AppButton
              title="Manually enter pincode"
              variant="text"
              onPress={() => Navigation.push(Routes.Home)}
            />
          </View>
        </View>
      </AppBottomSheet>
    </View>
  );
};

export default Onboarding;
