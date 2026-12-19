import { publicEnv } from "./env";

export const appConfig = {
  name: publicEnv.NEXT_PUBLIC_APP_NAME,
  url: publicEnv.NEXT_PUBLIC_APP_URL,
  apiBaseUrl: publicEnv.NEXT_PUBLIC_API_BASE_URL,
  contact: {
    whatsappNumber: publicEnv.NEXT_PUBLIC_WHATSAPP_NUMBER,
    phone: publicEnv.NEXT_PUBLIC_CONTACT_PHONE,
    mobile: "+260 966 780 192",
    email: publicEnv.NEXT_PUBLIC_CONTACT_EMAIL,
    address: "Stand No. 20249, No. 11/2, Fir Road, Woodlands, Lusaka",
    offices: "Lusaka · Kitwe",
  },
} as const;
