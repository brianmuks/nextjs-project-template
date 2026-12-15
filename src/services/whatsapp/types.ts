export type TemplateMessage = {
  /** E.164 number, e.g. "+260971234567". */
  to: string;
  /** Name of a template approved in WhatsApp Manager. */
  template: string;
  language: string;
  /** Values for the template body's {{1}}, {{2}}, … placeholders. */
  bodyParams: string[];
};

export type TextMessage = {
  to: string;
  body: string;
};

export type SentMessage = { id: string };

/**
 * Everything the site needs from WhatsApp, behind one interface. The Meta
 * Cloud API is the real provider; the log provider stands in until the
 * Fairworld number is verified. The inbox (next PR) builds on this too.
 */
export interface WhatsAppProvider {
  readonly name: string;
  /** Business-initiated messages must use an approved template. */
  sendTemplate(message: TemplateMessage): Promise<SentMessage>;
  /** Free-form replies, only within 24 hours of the customer's last message. */
  sendText(message: TextMessage): Promise<SentMessage>;
}
