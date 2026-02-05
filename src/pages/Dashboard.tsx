import React from "react";
import { movements } from "../data/mockData";
import { DataTable, Column } from "../components/DataTable";
import { StatCard } from "../components/StatCard";
import { Movement } from "../types";

const movementColumns: Column<Movement>[] = [
  { header: "Type", accessor: "type", sortKey: "type" },
  { header: "Item", accessor: "itemName", sortKey: "itemName" },
  { header: "Qty", accessor: (row) => row.quantity },
  { header: "Status", accessor: "status", sortKey: "status" },
  { header: "When", accessor: "occurredAt", sortKey: "occurredAt" }
];

export const Dashboard = () => (
  <div className="page">
    <div className="page-header">
      <div>
        <h1>Dashboard</h1>
        <p>Snapshot of inventory health across all locations.</p>
      </div>
      <button className="primary">Create movement</button>
    </div>

    <div className="stat-grid">
      <StatCard label="Available assets" value="1,248" change="+3.2%" tone="success" />
      <StatCard label="In transit" value="84" change="-1.4%" tone="primary" />
      <StatCard label="Reserved" value="132" change="+4.8%" tone="warning" />
      <StatCard label="Below minimum" value="9" change="+2" tone="warning" />
    </div>

    <div className="grid-2">
      <div className="card">
        <div className="card-header">
          <h3>Movement volume (last 30 days)</h3>
        </div>
        <div className="chart-placeholder">
          <div className="chart-bar" />
          <div className="chart-bar" />
          <div className="chart-bar" />
          <div className="chart-bar" />
          <div className="chart-bar" />
        </div>
      </div>
      <div className="card">
        <div className="card-header">
          <h3>Top moved items</h3>
        </div>
        <ul className="list">
          <li>
            <span>SFP+ 10G SR</span>
            <strong>186 moves</strong>
          </li>
          <li>
            <span>SwitchCore 48</span>
            <strong>92 moves</strong>
          </li>
          <li>
            <span>RTX 1000</span>
            <strong>58 moves</strong>
          </li>
        </ul>
      </div>
    </div>

    <div className="card">
      <div className="card-header">
        <h3>Recent movements</h3>
      </div>
      <DataTable data={movements} columns={movementColumns} />
    </div>
  </div>
);
