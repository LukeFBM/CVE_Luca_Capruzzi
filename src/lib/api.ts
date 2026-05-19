import { CVERawEntry, CVETableEntry } from "@/types/cve";

const API_URL = "https://dummyjson.com/c/6b25-ad69-4222-b625";

export async function fetchCVEs(): Promise<CVERawEntry[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch CVEs: ${response.status}`);
  }
  return response.json();
}

export function normalizeCVEData(raw: CVERawEntry[]): CVETableEntry[] {
  return raw.map((entry, index) => {
    const product = entry.products[0]?.product ?? "Unknown";
    const version = entry.products[0]?.version ?? "N/A";
    return {
      id: `${entry.cveid}-${product}-${version}-${index}`,
      cveid: entry.cveid,
      severity: entry.severity,
      product,
      version,
      patchAvailable: entry.patch.length > 0,
      patchUrls: entry.patch,
    };
  });
}
