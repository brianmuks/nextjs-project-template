import { publicEnv } from "./env";

export const appConfig = {
  name: publicEnv.NEXT_PUBLIC_APP_NAME,
  url: publicEnv.NEXT_PUBLIC_APP_URL,
  apiBaseUrl: publicEnv.NEXT_PUBLIC_API_BASE_URL,
} as const;
