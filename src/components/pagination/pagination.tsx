import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
}

export function Pagination({ currentPage, totalPages, onPrev, onNext }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center gap-4 justify-end mt-6">
      <span className="text-sm text-muted-foreground font-mono tracking-widest">
        <span className="text-foreground font-medium">{currentPage}</span>
        {" "}OF{" "}
        <span>{totalPages}</span>
      </span>
      <div className="flex gap-1.5">
        <Button variant="outline" onClick={onPrev} disabled={currentPage === 1}
          className="w-16 h-[41px] rounded-[30px] border-[0.5px] border-border px-5 py-2">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" onClick={onNext} disabled={currentPage === totalPages}
          className="w-16 h-[41px] rounded-[30px] border-[0.5px] border-border px-5 py-2">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
