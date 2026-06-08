export interface LocationState {
  latitude: number | null;
  longitude: number | null;

  city: string;
  state: string;
  country: string;

  pincode: string;

  loading: boolean;
  error: string | null;

  setLocation: (data: Partial<LocationState>) => void;
  clearLocation: () => void;
}
