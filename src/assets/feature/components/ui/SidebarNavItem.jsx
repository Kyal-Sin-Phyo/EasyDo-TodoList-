
const SidebarNavItem = ({ label, icon: Icon, count, isActive, setActiveTab }) => {

    return (
        <button onClick={() => setActiveTab()} className={`${isActive ? "border border-indigo-500/30 bg-indigo-500/15 text-indigo-400" : "border border-transparent text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200"} flex w-full shrink-0 items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors`}>
            <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${isActive ? "bg-indigo-500/15 text-indigo-400" : "bg-zinc-800 text-zinc-500"}`}>
                <Icon size={18} />
            </span>
            <div className="flex w-full items-center justify-between truncate">
                <span className="whitespace-nowrap">{label}</span>
                <span className={`${isActive ? "bg-indigo-500/15 text-indigo-300" : "bg-zinc-800 text-zinc-500"} rounded-full px-2 py-0.5 text-xs tabular-nums`}>{count}</span>
            </div>
        </button>
    )
}

export default SidebarNavItem;
