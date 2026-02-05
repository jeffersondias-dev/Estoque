import React from "react";
import { LoadingSkeleton } from "../components/LoadingSkeleton";

export const InventoryCount = () => (
  <div className="page">
    <div className="page-header">
      <div>
        <h1>Inventory Count</h1>
        <p>Run count sessions per location and generate adjustments.</p>
      </div>
      <button className="primary">Start count session</button>
    </div>

    <div className="card">
      <div className="card-header">
        <h3>Count session (São Paulo DC)</h3>
      </div>
      <LoadingSkeleton rows={5} />
    </div>
  </div>
);
