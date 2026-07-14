import StatusBadge from "./StatusBadge"
const runs = [
    {
        command: "Check unread emails",
        workflow: "Email",
        status: "Success",
        time: "2 min ago",
    },
    {
        command: "Check server health",
        workflow: "Server",
        status: "Running",
        time: "5 min ago",
    },
    {
        command: "Summarize GitHub issues",
        workflow: "GitHub",
        status: "Failed",
        time: "1 hour ago",
    },
] as const

const RunHistoryTable = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 mt-10">
            <h2 className="text-2xl font-semibold mb-6">
                Recent Runs
            </h2>

            <table className="w-full">
                <thead>
                    <tr className="border-b">
                        <th className="text-left py-3">Command</th>
                        <th className="text-left">Workflow</th>
                        <th className="text-left">Status</th>
                        <th className="text-left">Time</th>
                         <th className="text-left">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {runs.map((run, index) => (
                        <tr key={index} className="border-b hover:bg-slate-50">
                            <td className="py-4">{run.command}</td>
                            <td>{run.workflow}</td>
                            <td>
                                <StatusBadge status={run.status} />
                            </td>
                            <td>{run.time}</td>
                            <td>
                                <button className="text-blue-600 hover:underline">
                                    View
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default RunHistoryTable