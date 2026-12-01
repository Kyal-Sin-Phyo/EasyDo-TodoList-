
const TaskDetailBtn = ({ label, icon: Icon, color, bgColor, hoverColor, onClick }) => {

    return (
        <button
            onClick={onClick}
            style={{ "--btn-color": color, "--btn-bg": bgColor, "--btn-hover": hoverColor }} className="hover:bg-(--btn-hover) text-(--btn-color) bg-(--btn-bg) flex w-full items-center justify-center gap-2 rounded-lg border border-(--btn-color) px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30"
        >
            <Icon size={20} />
            {label}
        </button>
    )

}

export default TaskDetailBtn;
