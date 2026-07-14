import { useState } from "react";
import { Play } from "lucide-react";

const CommandInput = () => {
  const [command, setCommand] = useState("");

  const handleRun = () => {
    console.log(command);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
      <h2 className="text-xl font-semibold">
        Ask AgentOps
      </h2>

      <p className="text-gray-500 mt-1">
        Describe the task you want to automate.
      </p>

      <div className="flex gap-4 mt-6">
        <input
          type="text"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder="Check my unread emails..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleRun}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg flex items-center gap-2 transition"
        >
          <Play size={18} />
          Run
        </button>
      </div>
    </div>
  );
};

export default CommandInput;