import React from "react";

type StatCardProps = {
  label: string;
  value: string;
  change?: string;
  tone?: "primary" | "warning" | "success" | "neutral";
};

export const StatCard = ({ label, value, change, tone = "neutral" }: StatCardProps) => (
  <div className={`stat-card stat-${tone}`}>
    <div className="stat-label">{label}</div>
    <div className="stat-value">{value}</div>
    {change ? <div className="stat-change">{change}</div> : null}
  </div>
);
