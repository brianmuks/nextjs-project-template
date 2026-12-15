import "server-only";
import type { Inquiry } from "../schema";

export type StoredInquiry = Inquiry & { id: string; createdAt: string };

/**
 * Where inquiries and newsletter signups are saved. The in-memory store keeps
 * the site working in development; the backend (NestJS + Postgres) will
 * provide the real implementation, which the WhatsApp inbox reads from.
 */
export interface InquiryStore {
  saveInquiry(inquiry: Inquiry): Promise<StoredInquiry>;
  addSubscriber(email: string): Promise<{ alreadySubscribed: boolean }>;
}

class MemoryInquiryStore implements InquiryStore {
  private readonly inquiries: StoredInquiry[] = [];
  private readonly subscribers = new Set<string>();

  async saveInquiry(inquiry: Inquiry) {
    const stored = {
      ...inquiry,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    this.inquiries.push(stored);
    return stored;
  }

  async addSubscriber(email: string) {
    const key = email.toLowerCase();
    const alreadySubscribed = this.subscribers.has(key);
    this.subscribers.add(key);
    return { alreadySubscribed };
  }
}

let store: InquiryStore | undefined;

export function getInquiryStore(): InquiryStore {
  store ??= new MemoryInquiryStore();
  return store;
}
