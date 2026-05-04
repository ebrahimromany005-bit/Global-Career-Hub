import { useState, useRef, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import { Search, Briefcase, GraduationCap, Plane, Loader2, TrendingUp, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useSmartSearch, type SearchIndexItem, type SearchItemType } from "@/hooks/useSmartSearch";

const TYPE_ICONS: Record<SearchItemType, typeof Briefcase> = {
  job: Briefcase,
  scholarship: GraduationCap,
  immigration: Plane,
};

const TYPE_COLORS: Record<SearchItemType, string> = {
  job: "text-blue-600",
  scholarship: "text-amber-600",
  immigration: "text-green-600",
};

const TYPE_PATHS: Record<SearchItemType, string> = {
  job: "/jobs",
  scholarship: "/scholarships",
  immigration: "/immigration",
};

interface SmartSearchBarProps {
  placeholder?: string;
  className?: string;
  defaultValue?: string;
  filterType?: SearchItemType;
  onSearch?: (query: string) => void;
  autoFocus?: boolean;
  showDropdown?: boolean;
}

function SuggestionItem({
  item,
  onSelect,
}: {
  item: SearchIndexItem;
  onSelect: (item: SearchIndexItem) => void;
}) {
  const Icon = TYPE_ICONS[item.type];
  return (
    <button
      type="button"
      onMouseDown={(e) => { e.preventDefault(); onSelect(item); }}
      className="w-full flex items-start gap-3 px-4 py-3 hover:bg-muted/70 transition-colors text-left group"
    >
      <div className={`mt-0.5 shrink-0 ${TYPE_COLORS[item.type]}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {item.title}
        </div>
        <div className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
          <span className="truncate">{item.subtitle}</span>
          {item.country && (
            <>
              <span>·</span>
              <span className="shrink-0">{item.country}</span>
            </>
          )}
        </div>
      </div>
      {item.badge && (
        <Badge className="shrink-0 text-[10px] px-1.5 py-0 bg-accent/80 text-accent-foreground">
          {item.badge}
        </Badge>
      )}
    </button>
  );
}

export function SmartSearchBar({
  placeholder = "Search jobs, scholarships, visas…",
  className = "",
  defaultValue = "",
  filterType,
  onSearch,
  autoFocus = false,
  showDropdown = true,
}: SmartSearchBarProps) {
  const [, navigate] = useLocation();
  const [inputValue, setInputValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { results: rawResults, isIndexLoading, intent } = useSmartSearch(
    isOpen && inputValue.length >= 2 ? inputValue : ""
  );

  const results = filterType
    ? rawResults.filter((r) => r.type === filterType).slice(0, 5)
    : rawResults.slice(0, 5);

  const handleSelect = useCallback((item: SearchIndexItem) => {
    setIsOpen(false);
    navigate(item.href);
  }, [navigate]);

  const handleSubmit = useCallback((e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;
    setIsOpen(false);

    if (onSearch) {
      onSearch(inputValue);
      return;
    }

    const params = new URLSearchParams({ search: inputValue });
    if (filterType) {
      navigate(`${TYPE_PATHS[filterType]}?${params}`);
      return;
    }

    const targetType = intent.type ?? filterType;
    const basePath = targetType ? TYPE_PATHS[targetType] : "/jobs";
    navigate(`${basePath}?${params}`);
  }, [inputValue, intent, filterType, navigate, onSearch]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { setIsOpen(false); inputRef.current?.blur(); }
    if (e.key === "Enter") handleSubmit();
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const showSuggestions = showDropdown && isOpen && inputValue.length >= 2;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5 pointer-events-none" />
          <Input
            ref={inputRef}
            value={inputValue}
            autoFocus={autoFocus}
            placeholder={placeholder}
            className="pl-10 pr-10 h-12 text-base bg-card"
            onChange={(e) => {
              setInputValue(e.target.value);
              setIsOpen(true);
              if (onSearch) onSearch(e.target.value);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {isIndexLoading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
            {inputValue && !isIndexLoading && (
              <button
                type="button"
                onClick={() => { setInputValue(""); if (onSearch) onSearch(""); inputRef.current?.focus(); }}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </form>

      {showSuggestions && results.length > 0 && (
        <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-card border rounded-xl shadow-xl overflow-hidden">
          <div className="py-1">
            {results.map((item) => (
              <SuggestionItem key={`${item.type}-${item.id}`} item={item} onSelect={handleSelect} />
            ))}
          </div>
          <div className="border-t px-4 py-2.5 bg-muted/30 flex items-center gap-2 text-xs text-muted-foreground">
            <TrendingUp className="h-3.5 w-3.5" />
            Press Enter to see all results
          </div>
        </div>
      )}
    </div>
  );
}
