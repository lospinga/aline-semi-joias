export const storeAddress = "Rua 28 de setembro 1982B São Carlos Do Pinhal, Sao Paulo, Brazil";
export const storeCep = "13560-270";
export const storeAddressLines = [
  "Rua 28 de setembro, 1982B",
  "São Carlos do Pinhal · SP",
  `CEP ${storeCep}`,
];
export const storeAddressOneLine = storeAddressLines.join(" · ");
export const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(storeAddress)}&navigate=yes`;
export const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Aline Reimer Semijóias ${storeAddress}`)}`;
