import React from "react";

function StatCard({
  title,
  value,
  icon,
  color = "bg-orange-100 text-orange-600",
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
}) {
  return (
    <div className={`rounded-xl p-6 flex items-center gap-4 shadow-sm ${color}`}>
      <div className="text-3xl">{icon}</div>
      <div>
        <div className="text-lg font-semibold">{title}</div>
        <div className="text-2xl font-bold">{value}</div>
      </div>
    </div>
  );
}

export default StatCard;
