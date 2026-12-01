import TaskDetailBtn from "../ui/TaskDetailBtn";
import formatDate from "../../utils/formatDate";
import { useTaskContext } from "../../context/TaskContextProvider";
import { Check, Star, Briefcase, Calendar, Clock, X, PenLine, Trash2, UserRound, BookOpenText, Heart, Gamepad2 } from "lucide-react";

const categoryInfo = {
    work: { Icon: Briefcase, label: "Work", tone: "bg-blue-500/15 text-blue-400 border-blue-500/30" },
    personal: { Icon: UserRound, label: "Personal", tone: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
    study: { Icon: BookOpenText, label: "Study", tone: "bg-purple-500/15 text-purple-400 border-purple-500/30" },
    health: { Icon: Heart, label: "Health", tone: "bg-rose-500/15 text-rose-400 border-rose-500/30" },
    game: { Icon: Gamepad2, label: "Game", tone: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
};

const priorityInfo = {
    low: { label: "Low", tone: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
    medium: { label: "Medium", tone: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
    high: { label: "High", tone: "bg-rose-500/15 text-rose-400 border-rose-500/30" },
};

const ViewDetailsModal = () => {
    const { state, actions } = useTaskContext();
    const taskDetails = state.todos.find(todo => todo.id === state.selectTaskId);
    if (!taskDetails) return null;

    const category = categoryInfo[taskDetails.category?.toLowerCase()] || { label: taskDetails.category, Icon: null, tone: "bg-zinc-800 text-zinc-300 border-zinc-700" };
    const CategoryIcon = category.Icon;
    const priority = priorityInfo[taskDetails.priority?.toLowerCase()];

    return (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/70 p-3 backdrop-blur-md sm:p-6">
            <section role="dialog" aria-modal="true" aria-labelledby="task-details-title" className="my-auto flex w-full max-w-lg flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-5 text-zinc-100 shadow-2xl sm:p-6">
                <header className="mb-5 flex items-center justify-between border-b border-zinc-800 pb-4">
                    <div>
                        <h2 id="task-details-title" className="text-lg font-semibold tracking-tight text-zinc-100">Task details</h2>
                        <p className="mt-1 text-sm text-zinc-500">Review and update this task.</p>
                    </div>
                    <button type="button" onClick={() => actions.toggleViewDetailsModal(false)} aria-label="Close dialog" className="grid size-9 place-items-center rounded-lg text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200">
                        <X size={19} />
                    </button>
                </header>

                <div className="mb-5 flex items-start gap-3">
                    <button
                        type="button"
                        onClick={() => actions.isCompleted(taskDetails.id)}
                        aria-label={taskDetails.status ? "Mark task active" : "Mark task complete"}
                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition ${taskDetails.status ? "border-indigo-600 bg-indigo-600 text-white" : "border-zinc-700 bg-zinc-950 text-transparent hover:border-indigo-500"}`}
                    >
                        <Check size={13} strokeWidth={3} />
                    </button>
                    <h3 className={`min-w-0 flex-1 break-words text-base font-semibold ${taskDetails.status ? "text-zinc-500 line-through opacity-60" : "text-zinc-100"}`}>{taskDetails.task}</h3>
                    <button type="button" onClick={() => actions.isFavorite(taskDetails.id)} aria-label={taskDetails.favorite ? "Remove favorite" : "Add favorite"} className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-800 hover:text-amber-400">
                        <Star size={19} fill={taskDetails.favorite ? "#fbbf24" : "none"} color={taskDetails.favorite ? "#fbbf24" : "currentColor"} />
                    </button>
                </div>

                <dl className="divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 text-sm">
                    <div className="flex items-center justify-between gap-4 py-3">
                        <dt className="text-zinc-500">Category</dt>
                        <dd className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-medium ${category.tone}`}>
                            {CategoryIcon && <CategoryIcon size={14} />}{category.label}
                        </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                        <dt className="text-zinc-500">Priority</dt>
                        <dd className={priority ? `rounded-full border px-2.5 py-1 font-medium ${priority.tone}` : "text-zinc-400"}>{priority?.label || "Not set"}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                        <dt className="flex items-center gap-2 text-zinc-500"><Calendar size={15} />Due date</dt>
                        <dd className="text-zinc-300">{taskDetails.deadline ? formatDate(taskDetails.deadline) : "Not set"}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                        <dt className="flex items-center gap-2 text-zinc-500"><Clock size={15} />Created</dt>
                        <dd className="text-zinc-300">{formatDate(taskDetails.createDate)}</dd>
                    </div>
                    <div className="py-3">
                        <dt className="mb-1 font-medium text-zinc-400">Description</dt>
                        <dd className="whitespace-pre-wrap text-sm leading-6 text-zinc-300">{taskDetails.description || "No description"}</dd>
                    </div>
                </dl>

                <footer className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <TaskDetailBtn
                        label="Edit task"
                        icon={PenLine}
                        color="#a5b4fc"
                        bgColor="#312e8155"
                        hoverColor="#312e8177"
                        onClick={() => {
                            actions.startEdit(taskDetails.id);
                            actions.toggleViewDetailsModal(false);
                            actions.openAddTaskModal();
                        }}
                    />
                    <TaskDetailBtn
                        label="Delete task"
                        icon={Trash2}
                        color="#fb7185"
                        bgColor="#88133744"
                        hoverColor="#88133777"
                        onClick={() => {
                            actions.moveTrash(taskDetails.id);
                            actions.toggleViewDetailsModal(false);
                        }}
                    />
                </footer>
            </section>
        </div>
    );
};

export default ViewDetailsModal;
