import { useTaskContext } from "../../context/TaskContextProvider";
import { Search, X } from "lucide-react";

const SearchBar = () => {
    const { state, actions } = useTaskContext();
    return (
        <label className="flex h-10 w-full items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 transition focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500">
            <Search size={17} className="shrink-0 text-zinc-500" />
            <input type="search" value={state.search} placeholder="Search tasks…" onChange={e => actions.searchTask(e.target.value)} className="h-full min-w-0 flex-1 bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-500" />
            {state.search && <button type="button" aria-label="Clear search" onClick={() => actions.searchTask("")} className="grid size-6 place-items-center rounded text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"><X size={15} /></button>}
        </label>
    );
};

export default SearchBar;
