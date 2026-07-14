import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
}

const StatsCard = ({ title, value, icon: Icon }: StatsCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>

        <h2 className="text-3xl font-bold mt-2">
          {value}
        </h2>
      </div>

      <div className="bg-slate-100 p-3 rounded-lg">
        <Icon size={28} />
      </div>
    </div>
  );
};

export default StatsCard;