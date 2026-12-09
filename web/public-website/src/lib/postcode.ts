// Pure UK postcode utilities kept separate from Zod schemas so pages like Home and Areas
// do not bundle the entire Zod validation library just to parse postcodes.

// Official UK postcode pattern (supports SW1A 1AA, M1 1AE, EC1A 1BB, B33 8TH, etc.)
export const UK_POSTCODE_REGEX = /^(GIR\s?0AA|[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2})$/i;

export function normaliseUkPostcode(postcode: string): string {
  return postcode.trim().toUpperCase().replace(/\s+/g, " ");
}

export function isValidUkPostcode(postcode: string): boolean {
  return UK_POSTCODE_REGEX.test(normaliseUkPostcode(postcode));
}

export function extractOutwardCode(postcode: string): string {
  const cleaned = postcode.trim().toUpperCase().replace(/\s+/g, "");
  // Full UK postcode has a 3-character inward code at the end; outward code is everything before it
  if (cleaned.length >= 5 && UK_POSTCODE_REGEX.test(cleaned)) {
    return cleaned.slice(0, -3);
  }
  return postcode.trim().toUpperCase().split(/\s+/)[0] || "";
}
