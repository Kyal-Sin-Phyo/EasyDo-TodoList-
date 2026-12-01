const TaskCard = ({ label, icon: Icon, count, isActive, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        aria-pressed={isActive}
        className={`flex min-w-0 items-center gap-3 rounded-xl border bg-[#161F30] p-4 text-left shadow-xs transition-all hover:border-zinc-700 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30 ${isActive ? "border-indigo-500/40 ring-1 ring-indigo-500/15" : "border-zinc-800/80"}`}
    >
        <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${isActive ? "bg-indigo-500/15 text-indigo-400" : "bg-zinc-800 text-zinc-400"}`}>
            <Icon size={20} />
        </span>
        <span className="flex min-w-0 flex-col">
            <span className="truncate text-xs font-medium text-zinc-400 sm:text-sm">{label}</span>
            <span className={`text-xl font-semibold tracking-tight sm:text-2xl ${isActive ? "text-indigo-300 drop-shadow-[0_0_8px_rgba(129,140,248,0.35)]" : "text-zinc-100"}`}>{count}</span>
        </span>
    </button>
);

export default TaskCard;
