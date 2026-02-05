import React from "react";
import { consumables, locations } from "../data/mockData";
import { EmptyState } from "../components/EmptyState";

export const Consumables = () => (
  <div className="page">
    <div className="page-header">
      <div>
        <h1>Consumables</h1>
        <p>Quantities per location with minimum stock thresholds.</p>
      </div>
      <button className="primary">New item</button>
    </div>

    <div className="card">
      <table className="data-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Min stock</th>
            {locations.map((location) => (
              <th key={location.id}>{location.code}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {consumables.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.minStock}</td>
              {locations.map((location) => {
                const qty = item.locations[location.id] ?? 0;
                const low = qty < item.minStock;
                return (
                  <td key={location.id} className={low ? "low-stock" : undefined}>
                    {qty}
                  </td>
                );
              })}
              <td>
                <div className="row-actions">
                  <button className="secondary">Add</button>
                  <button className="secondary">Remove</button>
                  <button className="secondary">Transfer</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <EmptyState
      title="Need to track more consumables?"
      description="Add new peripherals, cables, or optics and set minimum stock per location."
      action={<button className="primary">Add consumable</button>}
    />
  </div>
);
