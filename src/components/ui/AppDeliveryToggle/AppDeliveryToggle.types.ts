export type DeliveryMode = "quick" | "shopAll";

export interface AppDeliveryToggleProps {
  value: DeliveryMode;
  onChange: (value: DeliveryMode) => void;
}
