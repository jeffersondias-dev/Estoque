import React from "react";

type ErrorStateProps = {
  title: string;
  description: string;
  action?: React.ReactNode;
};

export const ErrorState = ({ title, description, action }: ErrorStateProps) => (
  <div className="error-state">
    <h3>{title}</h3>
    <p>{description}</p>
    {action ? <div className="empty-action">{action}</div> : null}
  </div>
);
