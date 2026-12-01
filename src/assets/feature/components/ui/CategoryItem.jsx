

const CategoryItem = ({ label, icon: Icon, count, color, bgColor, sidebarOpen, isActive, categoryFn }) => {

    return (
        <button onClick={categoryFn} className={`${isActive ? "border border-indigo-500/30 bg-indigo-500/15 text-indigo-400" : "border border-transparent text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200"} flex w-full shrink-0 items-center justify-between gap-3 rounded-lg px-2.5 py-2 transition-colors`}>
            <span style={{ backgroundColor: bgColor }} className="grid size-9 shrink-0 place-items-center rounded-lg">
                <Icon color={color} size={18} />
            </span>
            <div className={`${sidebarOpen ? "flex" : "flex md:hidden"} truncate justify-between items-center w-full`}>
                <span className="whitespace-nowrap">
                    {label}
                </span>
                <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs tabular-nums text-zinc-500">
                    {count}
                </span>
            </div>
        </button>
    )
}

export default CategoryItem;
