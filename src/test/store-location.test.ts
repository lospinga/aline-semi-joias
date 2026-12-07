import { describe, expect, it } from "vitest";
import { wazeUrl } from "@/lib/store-location";

describe("store directions", () => {
  it("sends visitors to the address supplied by the owner", () => {
    const url = new URL(wazeUrl);
    expect(url.hostname).toBe("waze.com");
    expect(url.searchParams.get("q")).toBe("Rua 28 de setembro 1982B São Carlos Do Pinhal, Sao Paulo, Brazil");
    expect(url.searchParams.get("navigate")).toBe("yes");
  });
});