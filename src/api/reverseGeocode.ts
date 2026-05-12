export type ReverseLabel = {
  name: string;
  country_code?: string;
};

/** Browser-friendly reverse geocode (no API key). Falls back if the request fails. */
export async function reverseGeocodeLabel(lat: number, lon: number): Promise<ReverseLabel> {
  const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
    String(lat),
  )}&longitude=${encodeURIComponent(String(lon))}&localityLanguage=en`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("bad response");
    const j = (await res.json()) as Record<string, unknown>;
    const city = typeof j.city === "string" ? j.city : "";
    const locality = typeof j.locality === "string" ? j.locality : "";
    const subdivision =
      typeof j.principalSubdivision === "string" ? j.principalSubdivision : "";
    const country =
      typeof j.countryCode === "string"
        ? j.countryCode
        : typeof j.isoAlpha2 === "string"
          ? j.isoAlpha2
          : undefined;

    const name = city || locality || subdivision || "My location";
    return { name, country_code: country };
  } catch {
    return { name: "My location" };
  }
}
