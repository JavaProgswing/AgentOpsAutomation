import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatsCard from "../components/Dashboard/StatsCard";
import { Activity, CheckCircle, XCircle, PlayCircle } from "lucide-react";
import CommandInput from "../components/Dashboard/CommandInput";
import WorkflowGrid from "../components/Dashboard/WorkflowGrid";
import RunHistoryTable from "../components/Dashboard/RunHistoryTable";
import ResultViewer from "../components/Dashboard/ResultViewer";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-8">
          <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <StatsCard title="Total Runs" value={128} icon={Activity} />

            <StatsCard title="Successful" value={117} icon={CheckCircle} />

            <StatsCard title="Running" value={3} icon={PlayCircle} />

            <StatsCard title="Failed" value={8} icon={XCircle} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            ...
          </div>

          <CommandInput />

          <WorkflowGrid />

          <RunHistoryTable />

          <ResultViewer />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
