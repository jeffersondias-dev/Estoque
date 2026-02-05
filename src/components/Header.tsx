import React from "react";
import { Location } from "../types";

type HeaderProps = {
  locations: Location[];
  selectedLocation: string;
  onLocationChange: (value: string) => void;
};

export const Header = ({ locations, selectedLocation, onLocationChange }: HeaderProps) => (
  <header className="header">
    <div className="search">
      <input type="search" placeholder="Search serial, asset tag, model, or item" />
    </div>
    <div className="header-actions">
      <select
        value={selectedLocation}
        onChange={(event) => onLocationChange(event.target.value)}
      >
        <option value="all">All locations</option>
        {locations.map((location) => (
          <option key={location.id} value={location.id}>
            {location.name}
          </option>
        ))}
      </select>
      <button className="icon-button" aria-label="Notifications">
        🔔
      </button>
      <div className="avatar">
        <span>IR</span>
      </div>
    </div>
  </header>
);
