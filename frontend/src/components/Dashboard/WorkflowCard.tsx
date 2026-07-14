import type { LucideIcon } from "lucide-react";
import type { FaGithub } from "react-icons/fa";

interface WorkflowCardProps {
  title: string;
  description: string;
  icon: LucideIcon | typeof FaGithub;
}

const WorkflowCard = ({
  title,
  description,
  icon: Icon,
}: WorkflowCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
          <Icon size={24} />
        </div>

        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-slate-500">
            {description}
          </p>
        </div>
      </div>

      <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
        Run Workflow
      </button>
    </div>
  );
};

export default WorkflowCard;