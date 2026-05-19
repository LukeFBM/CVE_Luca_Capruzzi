import { X } from "lucide-react";
import { Severity, PatchStatus } from "@/types/cve";


interface FilterChipsProps {
  severityFilters: Severity[];
  patchFilters: PatchStatus[];
  onRemoveSeverity: (severity: Severity) => void;
  onRemovePatch: (status: PatchStatus) => void;
}

export function FilterChips({ severityFilters, patchFilters, onRemoveSeverity, onRemovePatch }: FilterChipsProps) {
  if (severityFilters.length === 0 && patchFilters.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 justify-end">
      {severityFilters.map((severity) => (
        <button key={`severity-${severity}`} onClick={() => onRemoveSeverity(severity)}
          className="flex items-center gap-1 px-3 py-1 text-xs leading-4 text-muted-foreground hover:text-foreground transition-colors">
          Severity: <span className="text-text-accent font-medium">{severity}</span>
          <X className="h-3 w-3 ml-1" />
        </button>
      ))}
      {patchFilters.map((status) => (
        <button key={`patch-${status}`} onClick={() => onRemovePatch(status)}
          className="flex items-center gap-1 px-3 py-1 text-xs leading-4 text-muted-foreground hover:text-foreground transition-colors">
          Patch: <span className="text-text-accent font-medium uppercase">{status}</span>
          <X className="h-3 w-3 ml-1" />
        </button>
      ))}
    </div>
  );
}
