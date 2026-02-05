import React from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: React.ReactNode;
};

export const EmptyState = ({ title, description, action }: EmptyStateProps) => (
  <div className="empty-state">
    <h3>{title}</h3>
    <p>{description}</p>
    {action ? <div className="empty-action">{action}</div> : null}
  </div>
);
