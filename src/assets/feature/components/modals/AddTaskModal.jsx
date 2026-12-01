import { useTaskContext } from "../../context/TaskContextProvider";
import { categories } from "../../data/initialData";
import { useState } from "react";
import { X } from "lucide-react";

const priorities = [
    { label: "Low", key: "low", tone: "border-emerald-500/30 text-emerald-400" },
    { label: "Medium", key: "medium", tone: "border-amber-500/30 text-amber-400" },
    { label: "High", key: "high", tone: "border-rose-500/30 text-rose-400" },
];

const fieldClass = "w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500";
const labelClass = "text-sm font-medium text-zinc-300";

const AddTaskModal = () => {
    const [error, setError] = useState({ inputTaskErr: false, inputCategoryErr: false });
    const { state, actions } = useTaskContext();

    const handleCancel = () => {
        actions.cancelAddTaskBox();
        actions.closeAddTaskModal();
    };

    const handleSubmit = () => {
        const inputTaskErr = !state.inputTask.trim();
        const inputCategoryErr = !state.inputCategory;
        setError({ inputTaskErr, inputCategoryErr });
        if (inputTaskErr || inputCategoryErr) return;

        if (state.isEdit) actions.saveEdit();
        else actions.addTask();
        actions.closeAddTaskModal();
    };

    return (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/70 p-3 backdrop-blur-md sm:p-6">
            <section role="dialog" aria-modal="true" aria-labelledby="task-modal-title" className="my-auto flex w-full max-w-2xl flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-5 text-zinc-100 shadow-2xl sm:p-6">
                <header className="flex items-center justify-between border-b border-zinc-800 pb-4">
                    <div>
                        <h2 id="task-modal-title" className="text-lg font-semibold tracking-tight text-zinc-100">{state.isEdit ? "Edit task" : "Add a task"}</h2>
                        <p className="mt-1 text-sm text-zinc-400">Capture the details and keep moving.</p>
                    </div>
                    <button type="button" onClick={handleCancel} aria-label="Close dialog" className="grid size-9 place-items-center rounded-lg text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"><X size={19} /></button>
                </header>

                <div className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-4">
                        <label className="flex flex-col gap-1.5">
                            <span className={labelClass}>Title <span className="text-rose-600">*</span></span>
                            <input autoFocus type="text" value={state.inputTask} onChange={e => actions.inputTask(e.target.value)} className={`${fieldClass} ${error.inputTaskErr ? "border-rose-400" : ""}`} placeholder="What needs to get done?" />
                            {error.inputTaskErr && <span className="text-xs text-rose-600">Add a title to continue.</span>}
                        </label>
                        <label className="flex flex-col gap-1.5">
                            <span className={labelClass}>Description</span>
                            <textarea value={state.inputDescription} onChange={e => actions.inputDescription(e.target.value)} className={`${fieldClass} min-h-28 resize-y`} placeholder="Add a few details (optional)" />
                        </label>
                        <label className="flex flex-col gap-1.5">
                            <span className={labelClass}>Category <span className="text-rose-600">*</span></span>
                            <select value={state.inputCategory} onChange={e => actions.inputCategory(e.target.value)} className={`${fieldClass} ${error.inputCategoryErr ? "border-rose-400" : ""}`}>
                                <option value="">Select a category</option>
                                {categories.map(category => <option key={category.key} value={category.key}>{category.label}</option>)}
                            </select>
                            {error.inputCategoryErr && <span className="text-xs text-rose-600">Choose a category to continue.</span>}
                        </label>
                    </div>

                    <div className="flex flex-col gap-4">
                        <fieldset className="flex flex-col gap-1.5">
                            <legend className={labelClass}>Priority</legend>
                            <div className="grid grid-cols-3 gap-2">
                                {priorities.map(priority => (
                                    <button type="button" key={priority.key} onClick={() => actions.inputPriority(state.inputPriority === priority.key ? "" : priority.key)} className={`rounded-lg border px-2 py-2.5 text-sm font-medium transition-colors ${state.inputPriority === priority.key ? "border-indigo-600 bg-indigo-600 text-white" : `bg-zinc-950 ${priority.tone} hover:bg-zinc-800`}`}>
                                        {priority.label}
                                    </button>
                                ))}
                            </div>
                        </fieldset>
                        <label className="flex flex-col gap-1.5">
                            <span className={labelClass}>Due date</span>
                            <input type="datetime-local" value={state.inputDeadline} onChange={e => actions.inputDeadline(e.target.value)} className={fieldClass} />
                        </label>
                    </div>
                </div>

                <footer className="flex flex-col-reverse gap-2 border-t border-zinc-800 pt-4 sm:flex-row sm:justify-end">
                    <button type="button" onClick={handleCancel} className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:bg-zinc-800">Cancel</button>
                    <button type="button" onClick={handleSubmit} className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500">{state.isEdit ? "Save changes" : "Add task"}</button>
                </footer>
            </section>
        </div>
    );
};

export default AddTaskModal;
