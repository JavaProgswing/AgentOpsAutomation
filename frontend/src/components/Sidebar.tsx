import { LayoutDashboard, Workflow, History } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">
        AgentOps Hub
      </h1>

      <nav className="space-y-4">
        <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-slate-800 transition">
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-slate-800 transition">
          <Workflow size={20} />
          Workflows
        </button>

        <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-slate-800 transition">
          <History size={20} />
          History
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;