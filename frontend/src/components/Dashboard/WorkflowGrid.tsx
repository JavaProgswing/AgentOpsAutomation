import WorkflowCard from "./WorkflowCard";
import { Mail, Server, Bell } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const WorkflowGrid = () => {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-semibold mb-6">
        Available Workflows
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <WorkflowCard
          title="Email Summarizer"
          description="Summarize unread emails"
          icon={Mail}
        />

        <WorkflowCard
          title="Server Monitor"
          description="Check CPU, RAM and Disk"
          icon={Server}
        />

        <WorkflowCard
          title="GitHub Summary"
          description="Summarize GitHub issues"
          icon={FaGithub}
        />

        <WorkflowCard
          title="Notification"
          description="Send Telegram alerts"
          icon={Bell}
        />
      </div>
    </div>
  );
};

export default WorkflowGrid;