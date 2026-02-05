import React from "react";
import { reservations } from "../data/mockData";
import { DataTable, Column } from "../components/DataTable";
import { Reservation } from "../types";

const columns: Column<Reservation>[] = [
  { header: "Requester", accessor: "requester", sortKey: "requester" },
  { header: "Item", accessor: "itemName" },
  { header: "Qty", accessor: (row) => row.quantity },
  { header: "Status", accessor: "status", sortKey: "status" },
  { header: "Expires", accessor: "expiresAt", sortKey: "expiresAt" }
];

export const Reservations = () => (
  <div className="page">
    <div className="page-header">
      <div>
        <h1>Reservations</h1>
        <p>Approvals, separation workflow, and expiration tracking.</p>
      </div>
      <button className="primary">New reservation</button>
    </div>

    <div className="card">
      <DataTable data={reservations} columns={columns} />
    </div>
  </div>
);
