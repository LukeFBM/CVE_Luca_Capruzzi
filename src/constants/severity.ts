import { Severity, SeverityLabel } from "@/types/cve";

export const SEVERITY_ORDER: Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW", "N/A"];

export const SEVERITY_LABELS: Record<Severity, SeverityLabel> = {
  CRITICAL: "CRIT", HIGH: "HIGH", MEDIUM: "MED", LOW: "LOW", "N/A": "N/A",
};

export const SEVERITY_COLORS: Record<Severity, string> = {
  CRITICAL: "text-red-500", HIGH: "text-orange-500", MEDIUM: "text-yellow-500",
  LOW: "text-teal-500", "N/A": "text-gray-500",
};
