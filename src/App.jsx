// App.jsx
import Sidebar from "./assets/feature/layout/Sidebar";
import MainBody from "./assets/feature/layout/MainBody";
import ModalManager from "./assets/feature/components/modals/ModalManager";

import { useTaskContext } from "./assets/feature/context/TaskContextProvider";

function App() {
	const {
		state,
	} = useTaskContext();
	const sidebarLayout = state.sidebarOpen
						? "grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)]"
						: "grid-cols-1 md:grid-cols-[80px_minmax(0,1fr)]";
	return (
		<main className={`relative grid ${sidebarLayout} w-full h-screen overflow-hidden bg-[#0B0F17] text-zinc-100 duration-200`}>
			<Sidebar />
			<MainBody />

			<ModalManager />
		</main>
	)
}

export default App;
