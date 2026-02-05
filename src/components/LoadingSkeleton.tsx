import React from "react";

type LoadingSkeletonProps = {
  rows?: number;
};

export const LoadingSkeleton = ({ rows = 3 }: LoadingSkeletonProps) => (
  <div className="skeleton">
    {Array.from({ length: rows }).map((_, index) => (
      <div key={index} className="skeleton-line" />
    ))}
  </div>
);
