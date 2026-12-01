
const SidebarMsg = ({ text, des, icon: Icon }) => {
    return (
        <div className="flex w-full shrink-0 items-center justify-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-4 shadow-xs">

            <span className="block overflow-hidden">
                <Icon className="text-indigo-400" strokeWidth={1.5} size={32} />
            </span>

            <p>
               <span className="text-sm font-semibold text-zinc-200">{text}</span><br />
               <span className="text-xs text-zinc-500">{des}</span>
            </p>

        </div>
    )
}

export default SidebarMsg;
