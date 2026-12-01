import { categories } from "../../data/initialData";
import { useTaskContext } from "../../context/TaskContextProvider";
import {
    Check,
    X
} from "lucide-react"

const SelectCategoryModal = ({ setIsOpenSelectCategory }) => {

    const {
        state,
        actions,
    } =  useTaskContext();

    return (
        <div className="absolute left-1/2 top-1/2 w-80 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-3 text-zinc-100 shadow-2xl">

            <div className="w-full h-auto flex justify-between items-center my-3.75 px-2.5">
                <h3 className="text-base font-semibold tracking-tight">Select category</h3>

                <button onClick={() => setIsOpenSelectCategory(false)} className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200">
                    <X size={20} />
                </button>

            </div>

            <div className="flex flex-col justify-start items-center gap-1.25 w-full h-auto ">
                {categories.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={`${item}-${idx}`}
                            onClick={() => {
                                actions.inputCategory(item.key);
                                setIsOpenSelectCategory(false)
                            }}
                            className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-zinc-800"
                        >
                            <div style={{ color: item.color }} className="flex justify-between items-center gap-2.5 font-medium">
                                <Icon size={20} />
                                <span>{item.label}</span>
                            </div>

                            {state.inputCategory === item.key && (
                                <Check size={20} className="text-indigo-400" />
                            )}
                        </button>
                    )
                })}
            </div>

        </div>
    )

}

export default SelectCategoryModal;
