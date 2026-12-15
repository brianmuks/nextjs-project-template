import type { WhatsAppProvider } from "./types";

const mask = (number: string) => number.replace(/\d(?=\d{3})/g, "•");

// Development stand-in: records what would have been sent, with the number
// masked so logs don't collect personal data.
export class LogProvider implements WhatsAppProvider {
  readonly name = "log";

  async sendTemplate(message: Parameters<WhatsAppProvider["sendTemplate"]>[0]) {
    console.info(
      `[whatsapp:log] template "${message.template}" to ${mask(message.to)}`,
    );
    return { id: `log-${crypto.randomUUID()}` };
  }

  async sendText(message: Parameters<WhatsAppProvider["sendText"]>[0]) {
    console.info(`[whatsapp:log] text to ${mask(message.to)}`);
    return { id: `log-${crypto.randomUUID()}` };
  }
}
