import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

interface ProductSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  priceRange: [number, number];
  onPriceChange: (value: [number, number]) => void;
  maxPrice: number;
  resultCount: number;
  showPriceFilter?: boolean;
}

const ProductSearch = ({ searchTerm, onSearchChange, priceRange, onPriceChange, maxPrice, resultCount, showPriceFilter = true }: ProductSearchProps) => {
  return (
    <div className="mb-8 p-4 sm:p-5 rounded-2xl gradient-card border border-border/60 shadow-soft">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products by name or description..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-11 pr-10 h-11 rounded-full bg-background border-border/60 focus-visible:ring-accent"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-secondary"
              aria-label="Clear search"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>

        {showPriceFilter && (
          <div className="flex-1 lg:max-w-md flex items-center gap-4 px-1">
            <span className="text-xs font-semibold text-muted-foreground whitespace-nowrap">Price</span>
            <Slider
              min={0}
              max={maxPrice}
              step={500}
              value={priceRange}
              onValueChange={(val) => onPriceChange(val as [number, number])}
              className="flex-1"
            />
            <span className="text-xs font-semibold text-primary whitespace-nowrap min-w-[110px] text-right">
              ≤ KSh {priceRange[1].toLocaleString()}
            </span>
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground mt-3">
        <span className="font-semibold text-primary">{resultCount}</span> product{resultCount !== 1 ? "s" : ""} match your filters
      </p>
    </div>
  );
};

export default ProductSearch;
