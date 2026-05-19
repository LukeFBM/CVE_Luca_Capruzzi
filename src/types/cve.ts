export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "N/A";
export type SeverityLabel = "CRIT" | "HIGH" | "MED" | "LOW" | "N/A";
export type PatchStatus = "available" | "unavailable";

export interface CVEProduct {
  product: string;
  version: string;
}

export interface CVSSScore {
  severity: string;
  baseScore: number;
  impactScore: number;
  vectorString: string;
}

export interface CVERawEntry {
  cveid: string;
  severity: Severity;
  cvss: { v2: CVSSScore | null; v3: CVSSScore | null; v4: CVSSScore | null };
  vendor: string;
  products: CVEProduct[];
  patch: string[];
  summary: string;
  source: string;
  vector: string;
  problems: string[];
  references: string[];
  published_date: string;
}

export interface CVETableEntry {
  id: string;
  cveid: string;
  severity: Severity;
  product: string;
  version: string;
  patchAvailable: boolean;
  patchUrls: string[];
}
