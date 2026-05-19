import { Severity, PatchStatus } from "@/types/cve";
import { SearchBar } from "./search-bar";
import { SeverityFilter } from "./severity-filter";
import { PatchFilter } from "./patch-filter";

interface FilterToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  severitySelected: Severity[];
  severityCounts: Record<Severity, number>;
  severityActiveCount: number;
  onToggleSeverity: (severity: Severity) => void;
  patchSelected: PatchStatus[];
  patchCounts: Record<PatchStatus, number>;
  patchActiveCount: number;
  onTogglePatch: (status: PatchStatus) => void;
}

export function FilterToolbar(props: FilterToolbarProps) {
  return (
    <div className="flex items-center gap-3 justify-end">
      <SearchBar value={props.searchQuery} onChange={props.onSearchChange} />
      <SeverityFilter selected={props.severitySelected} counts={props.severityCounts}
        activeCount={props.severityActiveCount} onToggle={props.onToggleSeverity} />
      <PatchFilter selected={props.patchSelected} counts={props.patchCounts}
        activeCount={props.patchActiveCount} onToggle={props.onTogglePatch} />
    </div>
  );
}
