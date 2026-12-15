import { z } from "zod";
import { apiClient } from "@services/api-client";
import type {
  SentMessage,
  TemplateMessage,
  TextMessage,
  WhatsAppProvider,
} from "./types";

const sendResponseSchema = z.object({
  messages: z.array(z.object({ id: z.string() })).min(1),
});

type MetaCloudConfig = {
  phoneNumberId: string;
  accessToken: string;
  apiVersion: string;
};

// The Cloud API wants the number without "+".
const toRecipient = (e164: string) => e164.replace(/^\+/, "");

/** WhatsApp Cloud API: https://developers.facebook.com/docs/whatsapp/cloud-api */
export class MetaCloudProvider implements WhatsAppProvider {
  readonly name = "meta-cloud";

  constructor(private readonly config: MetaCloudConfig) {}

  private async send(payload: Record<string, unknown>): Promise<SentMessage> {
    const { phoneNumberId, accessToken, apiVersion } = this.config;
    const { data } = await apiClient<z.infer<typeof sendResponseSchema>>(
      `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: { authorization: `Bearer ${accessToken}` },
        body: { messaging_product: "whatsapp", ...payload },
        schema: sendResponseSchema,
      },
    );
    return { id: data.messages[0].id };
  }

  sendTemplate({ to, template, language, bodyParams }: TemplateMessage) {
    return this.send({
      to: toRecipient(to),
      type: "template",
      template: {
        name: template,
        language: { code: language },
        components: bodyParams.length
          ? [
              {
                type: "body",
                parameters: bodyParams.map((text) => ({ type: "text", text })),
              },
            ]
          : [],
      },
    });
  }

  sendText({ to, body }: TextMessage) {
    return this.send({
      to: toRecipient(to),
      type: "text",
      text: { body, preview_url: true },
    });
  }
}
