const ZAMBIA_CODE = "260";

/**
 * Normalises a WhatsApp number to E.164 ("+260971234567").
 *
 * Accepts Zambian numbers as typed locally ("097 123 4567", "971234567") or
 * internationally ("+260 97 123 4567", "00260…"), and other countries'
 * numbers when they start with "+" or "00". Returns null when it can't be a
 * valid number.
 */
export function normaliseWhatsAppNumber(input: string): string | null {
  const trimmed = input.trim();
  const international = trimmed.startsWith("+") || trimmed.startsWith("00");
  let digits = trimmed.replace(/\D/g, "");

  if (international) {
    if (trimmed.startsWith("00")) digits = digits.slice(2);
  } else {
    // Local Zambian format: drop the trunk "0" and add the country code.
    if (digits.startsWith(ZAMBIA_CODE) && digits.length === 12) {
      // Already includes the country code, just without "+".
    } else {
      if (digits.startsWith("0")) digits = digits.slice(1);
      if (digits.length !== 9) return null;
      digits = ZAMBIA_CODE + digits;
    }
  }

  if (digits.startsWith(ZAMBIA_CODE)) {
    // Zambian mobile numbers: 9 digits after the country code, starting 7 or 9.
    if (!/^260[79]\d{8}$/.test(digits)) return null;
  } else if (!/^[1-9]\d{7,14}$/.test(digits)) {
    return null;
  }

  return `+${digits}`;
}
