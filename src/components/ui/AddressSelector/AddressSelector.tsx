import React from "react";
import { TouchableOpacity, View } from "react-native";
import AppIcon from "../AppIcon/AppIcon";

import AppText from "../AppText/AppText";
import { styles } from "./AddressSelector.styles";
import { AddressSelectorProps } from "./AddressSelector.types";

const AddressSelector = ({ title, address, onPress }: AddressSelectorProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.container}
      onPress={onPress}
    >
      <View style={styles.leftSection}>
        <AppIcon name="flash" size="lg" />

        <View style={styles.textContainer}>
          <AppText style={styles.title}>{title}</AppText>

          <AppText style={styles.address} numberOfLines={1}>
            {address}
          </AppText>
        </View>
      </View>

      <AppIcon name="chevron-down" size="sm" />
    </TouchableOpacity>
  );
};

export default AddressSelector;
