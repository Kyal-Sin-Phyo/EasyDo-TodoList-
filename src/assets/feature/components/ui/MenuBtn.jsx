import {
    Menu,
} from "lucide-react";

const MenuBtn = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="flex size-9 items-center justify-center rounded-lg bg-zinc-900 text-zinc-300 shadow-xs ring-1 ring-zinc-800 hover:bg-zinc-800"
        >
            <Menu />
        </button>
    )
}

export default MenuBtn;
