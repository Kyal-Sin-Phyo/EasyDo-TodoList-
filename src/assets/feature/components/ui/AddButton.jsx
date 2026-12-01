import {
    Plus
} from "lucide-react";

const AddButton = ({ onClick }) => {
    return (
        <button
            onClick={() => onClick()}
            className="flex h-10 w-auto items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/30"
        >
            <span>
                <Plus size={18} />
            </span>
            <span className="hidden sm:block">Add Task</span>
        </button>
    )
}

export default AddButton;
