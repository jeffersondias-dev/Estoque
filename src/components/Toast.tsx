import React from "react";

export type ToastVariant = "success" | "info" | "warning";

type ToastProps = {
  message: string;
  variant?: ToastVariant;
};

export const Toast = ({ message, variant = "info" }: ToastProps) => (
  <div className={`toast toast-${variant}`} role="status">
    {message}
  </div>
);
