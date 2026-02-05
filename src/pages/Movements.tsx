import React, { useState } from "react";
import { movements, locations } from "../data/mockData";
import { DataTable, Column } from "../components/DataTable";
import { Stepper, Step } from "../components/Stepper";
import { Toast } from "../components/Toast";
import { Movement } from "../types";

const steps: Step[] = [
  { title: "Type", description: "Choose movement type" },
  { title: "Details", description: "Items, quantities, and locations" },
  { title: "Review", description: "Confirm and submit" }
];

const columns: Column<Movement>[] = [
  { header: "ID", accessor: "id" },
  { header: "Type", accessor: "type", sortKey: "type" },
  { header: "Item", accessor: "itemName", sortKey: "itemName" },
  { header: "Qty", accessor: (row) => row.quantity },
  { header: "Status", accessor: "status", sortKey: "status" },
  { header: "When", accessor: "occurredAt", sortKey: "occurredAt" }
];

export const Movements = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [movementType, setMovementType] = useState("Transfer");
  const [showToast, setShowToast] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
      return;
    }
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
    setCurrentStep(0);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Movements</h1>
          <p>Create entries, transfers, reserves, and adjustments.</p>
        </div>
        <button className="primary">Export CSV</button>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Create movement</h3>
        </div>
        <Stepper steps={steps} currentStep={currentStep} />
        <div className="wizard">
          {currentStep === 0 ? (
            <div className="wizard-step">
              <label>
                Movement type
                <select value={movementType} onChange={(event) => setMovementType(event.target.value)}>
                  <option>Entry</option>
                  <option>Exit</option>
                  <option>Transfer</option>
                  <option>Adjustment</option>
                  <option>WriteOff</option>
                  <option>Reserve</option>
                  <option>CancelReserve</option>
                </select>
              </label>
              <label>
                Notes
                <textarea placeholder="Optional notes for the movement" />
              </label>
            </div>
          ) : null}
          {currentStep === 1 ? (
            <div className="wizard-step">
              <label>
                Item
                <input placeholder="Search asset or consumable" />
              </label>
              <label>
                Quantity
                <input type="number" defaultValue={1} />
              </label>
              <div className="grid-2">
                <label>
                  From
                  <select>
                    <option value="">Select location</option>
                    {locations.map((location) => (
                      <option key={location.id} value={location.id}>
                        {location.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  To
                  <select>
                    <option value="">Select location</option>
                    {locations.map((location) => (
                      <option key={location.id} value={location.id}>
                        {location.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          ) : null}
          {currentStep === 2 ? (
            <div className="wizard-step">
              <div className="review">
                <div>
                  <span>Type</span>
                  <strong>{movementType}</strong>
                </div>
                <div>
                  <span>Item</span>
                  <strong>SwitchCore 48</strong>
                </div>
                <div>
                  <span>Quantity</span>
                  <strong>2 units</strong>
                </div>
                <div>
                  <span>From → To</span>
                  <strong>São Paulo DC → Rio de Janeiro Edge</strong>
                </div>
              </div>
            </div>
          ) : null}
          <div className="wizard-actions">
            <button
              className="secondary"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
            >
              Back
            </button>
            <button className="primary" onClick={handleNext}>
              {currentStep === steps.length - 1 ? "Submit movement" : "Continue"}
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>All movements</h3>
          <div className="filters">
            <select>
              <option>All types</option>
              <option>Transfer</option>
              <option>Entry</option>
              <option>Exit</option>
            </select>
            <select>
              <option>All statuses</option>
              <option>Completed</option>
              <option>Pending</option>
            </select>
            <button className="secondary">Advanced filters</button>
          </div>
        </div>
        <DataTable data={movements} columns={columns} />
      </div>

      {showToast ? <Toast message="Movement submitted for review" variant="success" /> : null}
    </div>
  );
};
