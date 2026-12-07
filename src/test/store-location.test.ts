import { describe, expect, it } from "vitest";
import { wazeUrl, googleMapsUrl } from "@/lib/store-location";

describe("store directions", () => {
  it("searches Google Maps using the supplied store name and address", () => {
    const url = new URL(googleMapsUrl);
    expect(url.searchParams.get("query")).toBe("Aline Reimer Semijóias Rua 28 de setembro 1982B São Carlos Do Pinhal, Sao Paulo, Brazil");
  });
  it("sends visitors to the address supplied by the owner", () => {
    const url = new URL(wazeUrl);
    expect(url.hostname).toBe("waze.com");
    expect(url.searchParams.get("q")).toBe("Rua 28 de setembro 1982B São Carlos Do Pinhal, Sao Paulo, Brazil");
    expect(url.searchParams.get("navigate")).toBe("yes");
  });
});