import { describe, it, expect, vi, afterEach } from "vitest";
import { MetaCloudProvider } from "./meta-cloud-provider";

describe("MetaCloudProvider", () => {
  const provider = new MetaCloudProvider({
    phoneNumberId: "123",
    accessToken: "test-token",
    apiVersion: "v23.0",
  });

  afterEach(() => vi.unstubAllGlobals());

  it("sends an approved template with body parameters", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ messages: [{ id: "wamid.1" }] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const sent = await provider.sendTemplate({
      to: "+260971234567",
      template: "inquiry_received",
      language: "en",
      bodyParams: ["Mwila"],
    });

    expect(sent).toEqual({ id: "wamid.1" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://graph.facebook.com/v23.0/123/messages");
    expect(new Headers(init.headers).get("authorization")).toBe(
      "Bearer test-token",
    );
    expect(JSON.parse(init.body)).toEqual({
      messaging_product: "whatsapp",
      to: "260971234567",
      type: "template",
      template: {
        name: "inquiry_received",
        language: { code: "en" },
        components: [
          { type: "body", parameters: [{ type: "text", text: "Mwila" }] },
        ],
      },
    });
  });

  it("throws when the API rejects the message", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: { message: "bad" } }), {
          status: 400,
          headers: { "content-type": "application/json" },
        }),
      ),
    );

    await expect(
      provider.sendText({ to: "+260971234567", body: "Hi" }),
    ).rejects.toThrow(/status 400/);
  });
});
