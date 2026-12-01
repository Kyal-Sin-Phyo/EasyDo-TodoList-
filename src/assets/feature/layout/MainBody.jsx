import MenuBtn from "../components/ui/MenuBtn";
import AddButton from "../components/ui/AddButton";
import TaskCard from "../components/task/TaskCard";
import SearchBar from "../components/filters/SearchBar";
import CategoryFilter from "../components/filters/CategoryFilter";
import SortFilter from "../components/filters/SortFilter";
import TaskList from "../components/task/TaskList";
import TrashList from "../components/task/TrashList";
import CategoryFilterModal from "../components/modals/CategoryFilterModal";
import SortFilterModal from "../components/modals/SortFilterModal";
import { categories, sidebarItems } from "../data/initialData";
import { useTaskContext } from "../context/TaskContextProvider";
import formatDate from "../utils/formatDate";
import { useState } from "react";

const MainBody = () => {
    const { state, stats, filterProcessTasks, actions } = useTaskContext();
    const [isOpenCatFilter, setIsOpenCatFilter] = useState(false);
    const [isOpenSortFilter, setIsOpenSortFilter] = useState(false);

    return (
        <main className="scrollbar relative flex min-w-0 flex-col gap-4 overflow-y-auto bg-[#0B0F17] p-4 text-zinc-100 sm:p-6">
            <div className="flex w-full items-center justify-between md:hidden">
                <div className="flex items-center gap-3">
                    <MenuBtn onClick={() => actions.toggleSidebar(true)} />
                    <h1 className="text-xl font-semibold tracking-tight text-white">Easy<span className="text-indigo-400">Do</span></h1>
                </div>
                <AddButton onClick={() => actions.openAddTaskModal()} />
            </div>

            <header className="flex items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">Hello, Admin! 👋</h2>
                    <p className="mt-1 text-sm text-zinc-400">Here’s what’s happening with your tasks today.</p>
                </div>
                <div className="hidden md:block"><AddButton onClick={() => actions.openAddTaskModal()} /></div>
            </header>

            <section aria-label="Task summary" className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {sidebarItems.filter(item => item.key !== "trash").map(item => (
                    <TaskCard
                        key={item.key}
                        label={item.label}
                        icon={item.icon}
                        count={stats[item.key]}
                        isActive={state.activeTab === item.key}
                        onClick={() => actions.setActiveTab(item.key)}
                    />
                ))}
            </section>

            <section aria-label="Task filters" className="flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-900/90 p-2 shadow-xs sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1"><SearchBar /></div>
                <div className="grid grid-cols-2 gap-2 sm:flex">
                    <CategoryFilter activeCategory={state.category} openFilter={() => setIsOpenCatFilter(true)} />
                    <SortFilter activeSort={state.sort} openFilter={() => setIsOpenSortFilter(true)} />
                </div>
            </section>

            {state.activeTab !== "trash" ? (
                <section className="relative flex min-h-0 flex-1 flex-col gap-3">
                    <div className="grid min-h-0 grid-cols-1 gap-3">
                        {filterProcessTasks.length === 0 && (
                            <div className="grid min-h-48 place-content-center text-sm font-medium text-zinc-500">
                                {state.activeTab === "all" && "No tasks found"}
                                {state.activeTab === "completed" && "No completed tasks"}
                                {state.activeTab === "active" && "No active tasks"}
                                {state.activeTab === "favorites" && "No favorite tasks"}
                            </div>
                        )}
                        {filterProcessTasks.map(todo => (
                            <TaskList
                                key={todo.id}
                                task={todo.task}
                                category={todo.category}
                                priority={todo.priority}
                                endDate={formatDate(todo.deadline) || ""}
                                deadline={todo.deadline}
                                status={todo.status}
                                check={() => actions.isCompleted(todo.id)}
                                openEditMenu={() => actions.openEditMenuModal(todo.id)}
                            />
                        ))}
                    </div>
                </section>
            ) : (
                <section className="relative grid min-h-0 flex-1 grid-cols-1 content-start gap-3">
                    {state.trash.length === 0 && <div className="grid min-h-48 place-content-center text-sm font-medium text-zinc-500">Trash is empty</div>}
                    {state.trash.map(item => (
                        <TrashList
                            key={item.id}
                            task={item.task}
                            category={item.category}
                            priority={item.priority}
                            endDate={formatDate(item.deadline) || ""}
                            status={item.status}
                            restoreTask={() => actions.restoreTask(item.id)}
                            deleteTask={() => actions.permanentDeleted(item.id)}
                        />
                    ))}
                </section>
            )}

            {isOpenCatFilter && <CategoryFilterModal title="Category" activeCat={state.category} filterGrp={categories} filterFn={actions} closeFilter={() => setIsOpenCatFilter(false)} />}
            {isOpenSortFilter && <SortFilterModal activeSort={state.sort} filterFn={actions} closeFilter={() => setIsOpenSortFilter(false)} />}
        </main>
    );
};

export default MainBody;
