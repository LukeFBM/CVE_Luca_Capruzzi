import { ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { PatchStatus } from "@/types/cve";
import { useState } from "react";

interface PatchFilterProps {
  selected: PatchStatus[];
  counts: Record<PatchStatus, number>;
  activeCount: number;
  onToggle: (status: PatchStatus) => void;
}

const PATCH_OPTIONS: { value: PatchStatus; label: string }[] = [
  { value: "available", label: "Available" },
  { value: "unavailable", label: "Unavailable" },
];

export function PatchFilter({ selected, counts, activeCount, onToggle }: PatchFilterProps) {
  const [open, setOpen] = useState(false);
  const ChevronIcon = open ? ChevronDown : ChevronUp;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="outline" className="border-border text-foreground gap-1 text-xs font-normal" />}>
        Patch{activeCount > 0 ? ` (${activeCount})` : ""}
        <ChevronIcon className="h-4 w-4" />
      </PopoverTrigger>
      <PopoverContent className="w-48 p-3" align="end">
        <p className="text-3xs font-light text-muted-foreground uppercase tracking-wider font-mono mb-3">Filter by Patch</p>
        <div className="flex flex-col gap-2">
          {PATCH_OPTIONS.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2 cursor-pointer">
              <Checkbox checked={selected.includes(value)} onCheckedChange={() => onToggle(value)} />
              <span className="text-2xs font-bold">{label} ({counts[value]})</span>
            </label>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
