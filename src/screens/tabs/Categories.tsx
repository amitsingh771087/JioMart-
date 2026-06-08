import React from "react";
import { Text, View } from "react-native";

import AppText from "@/src/components/ui/AppText/AppText";
import { useLocationStore } from "@/src/store/useLocationStore";

const Categories = () => {
  const { city, pincode, latitude, longitude } = useLocationStore();
  return (
    <View>
      <Text>Categories</Text>
      <AppText>
        {city} - {pincode}
      </AppText>
    </View>
  );
};

export default Categories;
