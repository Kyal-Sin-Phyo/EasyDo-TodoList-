import { RotateCcw, Trash2 } from "lucide-react";

const TrashList = ({ task, category, priority, endDate, status, restoreTask, deleteTask }) => (
    <article className="flex w-full items-start gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/70 p-3.5 transition-all hover:border-zinc-700 hover:bg-zinc-900 sm:gap-4">
        <button type="button" onClick={restoreTask} aria-label="Restore task" className="grid size-8 shrink-0 place-items-center rounded-lg text-zinc-500 hover:bg-emerald-500/10 hover:text-emerald-400">
            <RotateCcw size={17} />
        </button>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
            <p className={`break-words text-sm font-medium sm:text-base ${status ? "text-zinc-500 opacity-60 line-through" : "text-zinc-100"}`}>{task}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-1 font-medium text-zinc-300">{category}</span>
                {priority && <span className="rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-1 font-medium text-zinc-300">{priority[0].toUpperCase() + priority.slice(1)}</span>}
                {endDate && <span className="rounded-full bg-zinc-800 px-2.5 py-1 font-medium text-zinc-400">{endDate}</span>}
            </div>
        </div>
        <button type="button" onClick={deleteTask} aria-label="Delete permanently" className="grid size-8 shrink-0 place-items-center rounded-lg text-zinc-500 hover:bg-rose-500/10 hover:text-rose-400">
            <Trash2 size={17} />
        </button>
    </article>
);

export default TrashList;
