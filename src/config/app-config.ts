import { publicEnv } from "./env";

export const appConfig = {
  name: publicEnv.NEXT_PUBLIC_APP_NAME,
  url: publicEnv.NEXT_PUBLIC_APP_URL,
  apiBaseUrl: publicEnv.NEXT_PUBLIC_API_BASE_URL,
  contact: {
    whatsappNumber: publicEnv.NEXT_PUBLIC_WHATSAPP_NUMBER,
    phone: publicEnv.NEXT_PUBLIC_CONTACT_PHONE,
    email: publicEnv.NEXT_PUBLIC_CONTACT_EMAIL,
    address: "Stand 20249, Fir Road, Woodlands, Lusaka",
    offices: "Lusaka · Kitwe",
  },
} as const;
