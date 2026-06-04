import { TextStyle } from "react-native";

export type TextVariant =
  | "hero"
  | "title"
  | "subtitle"
  | "body"
  | "caption"
  | "button";

export interface TextProps {
  children: React.ReactNode;
  variant?: TextVariant;
  color?: string;
  center?: boolean;
  numberOfLines?: number;
  style?: TextStyle;
}
