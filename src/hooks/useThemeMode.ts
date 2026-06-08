import { Gradients } from "@/src/constants";
import { useDeliveryStore } from "@/src/store/useDeliveryStore";

export const useThemeMode = () => {
  const { mode } = useDeliveryStore();

  const isQuick = mode === "quick";

  return {
    isQuick,

    headerGradient: isQuick ? Gradients.quickHeader : Gradients.shopHeader,
  };
};
