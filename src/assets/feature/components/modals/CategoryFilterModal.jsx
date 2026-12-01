import { useState } from "react";
import {
    X
} from "lucide-react";

const CategoryFilterModal = ({ title, activeCat, filterGrp, filterFn, closeFilter }) => {

    const [selectCategory, setSelectCategory] = useState(activeCat);

    return (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-md">
            <div className="flex w-full max-w-sm flex-col gap-1 rounded-xl border border-zinc-800 bg-zinc-900 p-5 text-sm font-medium text-zinc-300 shadow-2xl">
                <div className="flex justify-between items-center w-full h-auto">
                    <h2 className="mb-2 text-lg font-semibold tracking-tight text-zinc-100">{title}</h2>
                    <button onClick={closeFilter} className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200">
                        <X size={20} />
                    </button>
                </div>
                <button
                    onClick={() => setSelectCategory("all")}
                    className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left hover:bg-zinc-800"
                >
                    <span className={`block size-5 rounded-full ring-2 ring-indigo-400 ${selectCategory === "all" ? "border-4 border-zinc-900 bg-indigo-500" : "bg-transparent"}`}></span>
                    <span>All</span>
                </button>
                {filterGrp.map((item, idx) => (
                    <button
                        key={`${item.key}-${idx}`}
                        onClick={() => setSelectCategory(item.key)}
                    className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left hover:bg-zinc-800"
                    >
                        <span className={`block size-5 rounded-full ring-2 ring-indigo-400 ${selectCategory === item.key ? "border-4 border-zinc-900 bg-indigo-500" : "bg-transparent"}`}></span>
                        <span>{item.label}</span>
                    </button>
                ))}
                <div className="mt-3 flex w-full items-center justify-end gap-2 border-t border-zinc-800 pt-4">
                    <button onClick={closeFilter} className="rounded-lg border border-zinc-700 px-3.5 py-2 text-sm text-zinc-300 hover:bg-zinc-800">Cancel</button>
                    <button
                        onClick={() => {
                            filterFn.filterCategory(selectCategory)
                            closeFilter();
                        }}
                        className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CategoryFilterModal;
