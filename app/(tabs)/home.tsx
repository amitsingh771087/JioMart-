import Home from "@/src/screens/tabs/home/Home";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OnboardingPage() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Home />
    </SafeAreaView>
  );
}
