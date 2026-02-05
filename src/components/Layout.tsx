import React from "react";
import { Location } from "../types";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

type LayoutProps = {
  locations: Location[];
  selectedLocation: string;
  onLocationChange: (value: string) => void;
  children: React.ReactNode;
};

export const Layout = ({
  locations,
  selectedLocation,
  onLocationChange,
  children
}: LayoutProps) => (
  <div className="app-shell">
    <Sidebar />
    <div className="main">
      <Header
        locations={locations}
        selectedLocation={selectedLocation}
        onLocationChange={onLocationChange}
      />
      <div className="content">{children}</div>
    </div>
  </div>
);
