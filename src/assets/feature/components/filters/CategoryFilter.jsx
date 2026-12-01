import { ChartBarStacked, ChevronDown } from "lucide-react";

const CategoryFilter = ({ activeCategory, openFilter }) => (
    <button type="button" onClick={openFilter} className="flex h-10 min-w-0 items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 text-sm text-zinc-100 transition hover:bg-zinc-800 focus-visible:border-indigo-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500">
        <span className="flex min-w-0 items-center gap-2"><ChartBarStacked size={16} className="shrink-0 text-zinc-500" /><span className="truncate">{activeCategory === "all" ? "Category" : activeCategory}</span></span>
        <ChevronDown size={15} className="shrink-0 text-zinc-500" />
    </button>
);

export default CategoryFilter;
