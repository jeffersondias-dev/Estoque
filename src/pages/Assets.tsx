import React, { useMemo, useState } from "react";
import { assets, categories, locations, models } from "../data/mockData";
import { Drawer } from "../components/Drawer";
import { StatusPill } from "../components/StatusPill";
import { Asset } from "../types";

const statusOptions = [
  "All",
  "Available",
  "Reserved",
  "InUse",
  "InTransit",
  "Maintenance",
  "Retired"
];

export const Assets = () => {
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedModel, setSelectedModel] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [activeAsset, setActiveAsset] = useState<Asset | null>(null);

  const filtered = useMemo(() => {
    return assets.filter((asset) => {
      const model = models.find((item) => item.id === asset.modelId);
      const matchesStatus = selectedStatus === "All" || asset.status === selectedStatus;
      const matchesCategory =
        selectedCategory === "All" || model?.categoryId === selectedCategory;
      const matchesModel = selectedModel === "All" || model?.id === selectedModel;
      const matchesLocation =
        selectedLocation === "All" || asset.locationId === selectedLocation;
      return matchesStatus && matchesCategory && matchesModel && matchesLocation;
    });
  }, [selectedCategory, selectedLocation, selectedModel, selectedStatus]);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Serialized Assets</h1>
          <p>Track routers, switches, servers, and notebooks across locations.</p>
        </div>
        <button className="primary">Register asset</button>
      </div>

      <div className="filters">
        <select value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)}>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          <option value="All">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <select value={selectedModel} onChange={(event) => setSelectedModel(event.target.value)}>
          <option value="All">All models</option>
          {models.map((model) => (
            <option key={model.id} value={model.id}>
              {model.name}
            </option>
          ))}
        </select>
        <select
          value={selectedLocation}
          onChange={(event) => setSelectedLocation(event.target.value)}
        >
          <option value="All">All locations</option>
          {locations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.name}
            </option>
          ))}
        </select>
      </div>

      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Serial</th>
              <th>Asset Tag</th>
              <th>Model</th>
              <th>Location</th>
              <th>Status</th>
              <th>Last movement</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((asset) => {
              const model = models.find((item) => item.id === asset.modelId);
              const location = locations.find((item) => item.id === asset.locationId);
              return (
                <tr key={asset.id} onClick={() => setActiveAsset(asset)}>
                  <td>{asset.serialNumber}</td>
                  <td>{asset.assetTag}</td>
                  <td>{model?.name}</td>
                  <td>{location?.name}</td>
                  <td>
                    <StatusPill status={asset.status} />
                  </td>
                  <td>{new Date(asset.lastMovementAt).toLocaleDateString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Drawer
        title={activeAsset ? `Asset ${activeAsset.assetTag}` : ""}
        isOpen={!!activeAsset}
        onClose={() => setActiveAsset(null)}
      >
        {activeAsset ? (
          <div className="drawer-content">
            <div className="detail-grid">
              <div>
                <span>Serial number</span>
                <strong>{activeAsset.serialNumber}</strong>
              </div>
              <div>
                <span>Status</span>
                <StatusPill status={activeAsset.status} />
              </div>
              <div>
                <span>Model</span>
                <strong>{models.find((item) => item.id === activeAsset.modelId)?.name}</strong>
              </div>
              <div>
                <span>Location</span>
                <strong>{locations.find((item) => item.id === activeAsset.locationId)?.name}</strong>
              </div>
            </div>
            <h4>Movement timeline</h4>
            <ul className="timeline">
              <li>
                <span>Transfer to RJ Edge</span>
                <span className="muted">2024-06-18 · Logistics</span>
              </li>
              <li>
                <span>Reserved for deployment</span>
                <span className="muted">2024-06-10 · Ops</span>
              </li>
              <li>
                <span>Received at SP DC</span>
                <span className="muted">2024-06-02 · Procurement</span>
              </li>
            </ul>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
};
