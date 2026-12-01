// Sidebar.jsx
import SidebarNavItem from '../components/ui/SidebarNavItem';
import { sidebarItems, categories } from '../data/initialData';
import CategoryItem from "../components/ui/CategoryItem";
import SidebarMsg from '../components/ui/SidebarMsg';
import { useTaskContext } from '../context/TaskContextProvider';
import {
    PanelLeft,
    X,
    ChartBarStacked,
    MoonStar,
} from 'lucide-react';


const Slidebar = () => {

    const {
        state,
        stats,
        trashCount,
        actions,
    } = useTaskContext();

    return (
        <aside className={`group scrollbar ${state.sidebarOpen ? "left-0" : "-left-full"} absolute md:relative md:left-0 z-40 h-full w-full overflow-x-hidden overflow-y-auto border-r border-zinc-800 bg-[#111827] p-3 text-sm font-medium text-zinc-300 duration-300 md:z-auto`}>

            {/* Title */}
            <div className="mb-8 flex w-full items-center justify-between px-2">
                <div className={`${state.sidebarOpen ? "" : "block group-hover:hidden"} flex gap-2.5`}>
                    <span className='w-10 h-10 p-1 overflow-hidden'>
                        <img src="/logo.png" alt="Logo" className='w-full h-full aspect-square object-contain' />
                    </span>
                    <h1 className={`${state.sidebarOpen ? "block" : "block md:hidden"} text-xl font-semibold tracking-tight text-white`}>Easy<span className='text-indigo-400'>Do</span></h1>
                </div>
                <button
                    onClick={() => actions.toggleSidebar(!state.sidebarOpen)}
                    className={`${state.sidebarOpen ? "md:flex hidden" : "hidden group-hover:flex"} size-9 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-200`}
                >
                    <PanelLeft />
                </button>
                <button
                    onClick={() => actions.toggleSidebar(false)}
                    className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-200 md:hidden"
                >
                    <X />
                </button>
            </div>
            {/* Nav Items */}
            <div className="flex w-full flex-col items-center gap-1">
                {sidebarItems.map((item, idx) => (
                    <SidebarNavItem
                        key={`${item.key}-${idx}`}
                        label={item.label}
                        icon={item.icon}
                        count={item.key === "trash" ? trashCount : stats[item.key]}
                        isActive={state.activeTab === item.key}
                        setActiveTab={() => {
                            actions.setActiveTab(item.key)
                            actions.toggleSidebar(false);
                        }}
                    />
                ))}
            </div>
            <div className="my-6 h-px w-full bg-zinc-800"></div>
            {/* Categories Item */}
            <div className="mb-8 flex w-full flex-col items-center gap-1">
                <div className="mb-2 flex w-full items-center justify-between px-2">
                    <h2 className={`${state.sidebarOpen ? "block" : "block md:hidden"} text-xs font-semibold uppercase tracking-wider text-zinc-500`}>Categories</h2>
                    <span className="grid size-9 place-items-center rounded-lg text-zinc-500">
                        <ChartBarStacked size={18} />
                    </span>
                </div>
                {categories.map((cat, idx) => (
                    <CategoryItem
                        key={`${cat.key}-${idx}`}
                        label={cat.label}
                        icon={cat.icon}
                        count={stats.categories[cat.key]}
                        color={cat.color}
                        bgColor={cat.bgColor}
                        sidebarOpen={state.sidebarOpen}
                        isActive={state.category === cat.key}
                        categoryFn={() => {
                            actions.filterCategory(cat.key);
                            actions.toggleSidebar(false);
                        }}
                    />
                ))}
            </div>
            {state.sidebarOpen &&
                <SidebarMsg
                    text="Stay Productive!"
                    des="You've got this 💪"
                    icon={MoonStar}
                />
            }

        </aside>
    )
}

export default Slidebar;
