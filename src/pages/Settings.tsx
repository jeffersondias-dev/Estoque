import React from "react";
import { ErrorState } from "../components/ErrorState";

export const Settings = () => (
  <div className="page">
    <div className="page-header">
      <div>
        <h1>Settings</h1>
        <p>Manage locations, categories, models, and roles.</p>
      </div>
      <button className="primary">Add location</button>
    </div>

    <ErrorState
      title="Settings are read-only in the demo"
      description="Connect to your system to enable configuration actions."
      action={<button className="secondary">Learn more</button>}
    />
  </div>
);
