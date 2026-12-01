import { useTaskContext } from "../../context/TaskContextProvider";
import {
    Eye,
    PenLine,
    Star,
    Trash2,
} from "lucide-react"

const EditMenuModal = () => {

    const {
        state,
        actions
    } = useTaskContext();

    const selectTask = state.todos.find(todo => todo.id === state.selectTaskId);
    if(!selectTask) return;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 p-4 backdrop-blur-md sm:pr-8">

            <button type="button" aria-label="Close task menu" onClick={() => actions.closeEditMenuModal()} className="absolute inset-0 z-0 cursor-default"></button>

            <div className="z-10 flex w-full max-w-64 flex-col items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-sm font-medium text-zinc-300 shadow-2xl">

                <button
                    onClick={() => {
                        actions.toggleViewDetailsModal(true)
                        actions.closeEditMenuModal()
                    }}
                    className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left transition hover:bg-zinc-800"
                >
                    <Eye size={20} />
                    View Details
                </button>
                <button
                    onClick={() => {
                        actions.startEdit(selectTask.id);
                        actions.closeEditMenuModal();
                        actions.openAddTaskModal();
                    }}
                    className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left transition hover:bg-zinc-800"
                >
                    <PenLine size={20} />
                    Edit Task
                </button>
                <button
                    onClick={() => actions.isFavorite(selectTask.id)}
                    className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left transition hover:bg-zinc-800"
                >

                    <Star size={20} fill={`${selectTask.favorite ? "#F59E0B" : "none"}`} color={`${selectTask.favorite ? "#F59E0B" : "#1F2937"}`} />
                    {selectTask.favorite ? "Remove Favorite" : "Add Favorite"}
                </button>

                <span className="my-1 block h-px w-full bg-zinc-800"></span>

                <button
                    onClick={() => {
                        actions.moveTrash(selectTask.id)
                        actions.toggleViewDetailsModal(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left text-rose-700 transition hover:bg-rose-50"
                >
                    <Trash2 size={20} />
                    Move To Trash
                </button>

            </div>

        </div>
    )
}

export default EditMenuModal;
