import { UserCircle } from "lucide-react"

const Navbar = () => {
    return (
        <header className="h-16 bg-white border-b flex items-center justify-between px-8">
            <h2 className="text-xl font-semibold">
                Dashboard
            </h2>

            <div className="flex items-center gap-3">
                <UserCircle size={38} className="text-slate-500" />
            </div>
        </header>
    )
}

export default Navbar