import { describe, expect, it } from "vitest";
import { storeAddressLines, storeAddressOneLine, wazeUrl, googleMapsUrl } from "@/lib/store-location";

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
  it("shows the address supplied by the owner, with its CEP", () => {
    expect(storeAddressLines).toEqual([
      "Rua 28 de setembro, 1982B",
      "São Carlos do Pinhal · SP",
      "CEP 13560-270",
    ]);
    expect(storeAddressOneLine).toContain("CEP 13560-270");
  });
});