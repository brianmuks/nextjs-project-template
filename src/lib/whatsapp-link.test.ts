import { describe, it, expect } from "vitest";
import { whatsAppHref } from "./whatsapp-link";

describe("whatsAppHref", () => {
  it("links to the configured number", () => {
    expect(whatsAppHref()).toBe("https://wa.me/260211840225");
  });

  it("encodes the pre-filled message", () => {
    expect(whatsAppHref("Hi & hello?")).toBe(
      "https://wa.me/260211840225?text=Hi%20%26%20hello%3F",
    );
  });
});
