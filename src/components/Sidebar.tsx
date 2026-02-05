import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/" },
  { label: "Assets", to: "/assets" },
  { label: "Consumables", to: "/consumables" },
  { label: "Movements", to: "/movements" },
  { label: "Reservations", to: "/reservations" },
  { label: "Inventory Count", to: "/inventory-count" },
  { label: "Settings", to: "/settings" }
];

export const Sidebar = () => (
  <aside className="sidebar">
    <div className="brand">
      <div className="brand-mark">NN</div>
      <div>
        <div className="brand-title">NeutralNet</div>
        <div className="brand-subtitle">Inventory Control</div>
      </div>
    </div>
    <nav>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
    <div className="sidebar-footer">
      <span className="status-dot" />
      Operational
    </div>
  </aside>
);
