import * as Location from "expo-location";

export const getCurrentLocation = async () => {
  const permission = await Location.requestForegroundPermissionsAsync();

  if (permission.status !== "granted") {
    throw new Error("Location permission denied");
  }

  const currentLocation = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  const reverseGeocode = await Location.reverseGeocodeAsync({
    latitude: currentLocation.coords.latitude,
    longitude: currentLocation.coords.longitude,
  });

  return {
    latitude: currentLocation.coords.latitude,
    longitude: currentLocation.coords.longitude,

    city: reverseGeocode?.[0]?.city || "",
    state: reverseGeocode?.[0]?.region || "",
    country: reverseGeocode?.[0]?.country || "",
    pincode: reverseGeocode?.[0]?.postalCode || "",
  };
};
