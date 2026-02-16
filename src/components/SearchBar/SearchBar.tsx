import { forwardRef } from "react";
import { Search } from "lucide-react";

const isMac =
  typeof navigator !== "undefined" &&
  /Mac|iPod|iPhone|iPad/.test(navigator.platform);

export const SearchBar = forwardRef<
  HTMLInputElement,
  {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    showShortcut?: boolean;
    className?: string;
  }
>(function SearchBar(
  {
    value,
    onChange,
    placeholder = "Search…",
    showShortcut = true,
    className = "",
  },
  ref
) {
  return (
    <div className={`relative w-full ${className}`}>
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
        size={18}
        aria-hidden
      />
      <input
        ref={ref}
        type="search"
        role="searchbox"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-10 pr-24 focus:ring-2 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all outline-none text-slate-200 placeholder:text-slate-500"
        aria-label={placeholder}
      />
      {showShortcut && (
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:inline-flex items-center gap-2.5 px-2 py-1 rounded-md bg-slate-800/80 border border-slate-700 text-slate-400 text-xs font-medium">
          <span>{isMac ? "⌘" : "Ctrl"}</span>
          <span>+ K</span>
        </kbd>
      )}
    </div>
  );
});
