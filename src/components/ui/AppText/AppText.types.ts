import { ReactNode } from "react";
import { StyleProp, TextStyle } from "react-native";

export type TextVariant =
  | "hero"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "body"
  | "bodySmall"
  | "label"
  | "caption"
  | "button";

export interface TextProps {
  children: ReactNode;
  variant?: TextVariant;
  color?: string;
  center?: boolean;
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
}
