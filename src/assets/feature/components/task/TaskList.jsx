import { Check, Ellipsis, Briefcase, UserRound, BookOpenText, Heart, Gamepad2 } from "lucide-react";

const categoryDetails = {
    work: { label: "Work", Icon: Briefcase, tone: "bg-blue-500/15 text-blue-400 border border-blue-500/30" },
    personal: { label: "Personal", Icon: UserRound, tone: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" },
    study: { label: "Study", Icon: BookOpenText, tone: "bg-purple-500/15 text-purple-400 border border-purple-500/30" },
    health: { label: "Health", Icon: Heart, tone: "bg-rose-500/15 text-rose-400 border border-rose-500/30" },
    game: { label: "Game", Icon: Gamepad2, tone: "bg-amber-500/15 text-amber-400 border border-amber-500/30" },
};

const priorityTones = {
    high: "bg-rose-500/15 text-rose-400 border-rose-500/30 before:bg-rose-400",
    medium: "bg-amber-500/15 text-amber-400 border-amber-500/30 before:bg-amber-400",
    low: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 before:bg-emerald-400",
};

const TaskList = ({ task, category, priority, endDate, deadline, status, check, openEditMenu }) => {
    const categoryInfo = categoryDetails[category?.toLowerCase()] || { label: category, Icon: null, tone: "bg-zinc-800 text-zinc-300 border border-zinc-700" };
    const CategoryIcon = categoryInfo.Icon;
    const isOverdue = Boolean(deadline) && new Date(deadline).getTime() < Date.now() && !status;

    return (
        <article className="flex w-full items-start gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/70 p-3.5 transition-all hover:border-zinc-700 hover:bg-zinc-900 sm:gap-4">
            <button
                type="button"
                onClick={check}
                aria-label={status ? "Mark task active" : "Mark task complete"}
                aria-pressed={status}
                className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30 ${status ? "border-indigo-600 bg-indigo-600 text-white" : "border-zinc-700 bg-zinc-950 text-transparent hover:border-indigo-500"}`}
            >
                <Check size={13} strokeWidth={3} />
            </button>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p onClick={check} className={`cursor-pointer break-words text-sm font-medium sm:text-base ${status ? "text-zinc-500 opacity-60 line-through" : "text-zinc-100"}`}>{task}</p>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium ${categoryInfo.tone}`}>
                        {CategoryIcon && <CategoryIcon size={13} />}{categoryInfo.label}
                    </span>
                    {priority && <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium before:size-1.5 before:rounded-full ${priorityTones[priority.toLowerCase()] || "border-zinc-700 bg-zinc-800 text-zinc-300 before:bg-zinc-400"}`}>{priority[0].toUpperCase() + priority.slice(1)}</span>}
                    {endDate && <span className={`rounded-full px-2.5 py-1 font-medium ${isOverdue ? "bg-rose-500/15 text-rose-400" : "bg-zinc-800 text-zinc-400"}`}>{isOverdue ? `Overdue · ${endDate}` : endDate}</span>}
                </div>
            </div>
            <button type="button" onClick={openEditMenu} aria-label="Task options" className="grid size-8 shrink-0 place-items-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-zinc-200">
                <Ellipsis size={19} />
            </button>
        </article>
    );
};

export default TaskList;
