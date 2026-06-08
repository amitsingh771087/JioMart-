import { useState } from "react";

import { getCurrentLocation } from "@/src/services/location.service";
import { useLocationStore } from "@/src/store/useLocationStore";

export const useLocation = () => {
  const setLocation = useLocationStore((state) => state.setLocation);

  const [loading, setLoading] = useState(false);

  const requestLocation = async () => {
    try {
      setLoading(true);

      const data = await getCurrentLocation();

      setLocation(data);

      return data;
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    requestLocation,
  };
};
