
const StatusBtn = ({ label, isActive, setActiveTab }) => {
    return (
        <button onClick={() => setActiveTab()} className={`${isActive ? "border border-indigo-500/30 bg-indigo-500/15 text-indigo-400" : "border border-transparent text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200"} w-30 cursor-pointer rounded-lg px-2 py-2.5 text-sm font-medium transition-colors`}>
            {label}
        </button>
    )
}

export default StatusBtn;
