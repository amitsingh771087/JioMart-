import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, Modal, Pressable, View } from "react-native";

import { styles } from "./AppBottomSheet.styles";
import { AppBottomSheetProps } from "./AppBottomSheet.types";

const SCREEN_HEIGHT = Dimensions.get("window").height;

const AppBottomSheet = ({
  visible,
  onClose,
  children,
  height = "60%",
}: AppBottomSheetProps) => {
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateY, {
        toValue: SCREEN_HEIGHT,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      statusBarTranslucent
    >
      <View style={styles.container}>
        <Pressable
          style={styles.backdrop}
          onPress={() => console.log("click on close")}
        />

        <Animated.View
          style={[
            styles.sheet,
            {
              height,
              transform: [{ translateY }],
            },
          ]}
        >
          {/* <View style={styles.handle} /> */}
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
};

export default AppBottomSheet;
