import "server-only";
import { serverEnv } from "@config/server-env";
import { LogProvider } from "./log-provider";
import { MetaCloudProvider } from "./meta-cloud-provider";
import type { WhatsAppProvider } from "./types";

export type * from "./types";

let provider: WhatsAppProvider | undefined;

export function getWhatsAppProvider(): WhatsAppProvider {
  if (!provider) {
    const { WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN } = serverEnv;
    provider =
      WHATSAPP_PHONE_NUMBER_ID && WHATSAPP_ACCESS_TOKEN
        ? new MetaCloudProvider({
            phoneNumberId: WHATSAPP_PHONE_NUMBER_ID,
            accessToken: WHATSAPP_ACCESS_TOKEN,
            apiVersion: serverEnv.WHATSAPP_GRAPH_API_VERSION,
          })
        : new LogProvider();
  }
  return provider;
}
