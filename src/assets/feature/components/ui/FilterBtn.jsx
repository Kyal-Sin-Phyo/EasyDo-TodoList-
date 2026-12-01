import {
    SlidersHorizontal,
} from "lucide-react"

const FilterBtn = () => {
    return (
        <button className="flex h-10 w-auto items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-2 text-sm font-medium text-zinc-100 transition-colors hover:bg-zinc-800">
            <span>
                <SlidersHorizontal size="20px" />
            </span>
        </button>
    )
}

export default FilterBtn;
