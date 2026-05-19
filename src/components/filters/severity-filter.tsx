import { ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Severity } from "@/types/cve";
import { SEVERITY_ORDER } from "@/constants/severity";
import { useState } from "react";

interface SeverityFilterProps {
  selected: Severity[];
  counts: Record<Severity, number>;
  activeCount: number;
  onToggle: (severity: Severity) => void;
}

const SEVERITY_DISPLAY_LABELS: Record<Severity, string> = {
  CRITICAL: "Critical", HIGH: "High", MEDIUM: "Medium", LOW: "Low", "N/A": "Unknown",
};

export function SeverityFilter({ selected, counts, activeCount, onToggle }: SeverityFilterProps) {
  const [open, setOpen] = useState(false);
  const ChevronIcon = open ? ChevronDown : ChevronUp;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="outline" className="border-border text-foreground gap-1 text-xs font-normal" />}>
        Severity{activeCount > 0 ? ` (${activeCount})` : ""}
        <ChevronIcon className="h-4 w-4" />
      </PopoverTrigger>
      <PopoverContent className="w-56 p-3 border border-table-border bg-surface-primary" align="end">
        <p className="text-3xs font-light text-muted-foreground uppercase tracking-wider font-mono mb-3">Filter by Severity</p>
        <div className="flex flex-col gap-2">
          {SEVERITY_ORDER.map((severity) => {
            const isChecked = selected.includes(severity);
            return (
              <label key={severity} className="flex items-center gap-2 cursor-pointer">
                <Checkbox checked={isChecked} onCheckedChange={() => onToggle(severity)} />
                <span className="text-2xs font-bold">{SEVERITY_DISPLAY_LABELS[severity]} ({counts[severity]})</span>
              </label>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
