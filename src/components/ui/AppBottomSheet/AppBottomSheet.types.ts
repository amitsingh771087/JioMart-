import { ReactNode } from "react";

export interface AppBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  height?: number | `${number}%`;
}
