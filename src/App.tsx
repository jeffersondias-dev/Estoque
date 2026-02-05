import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { locations } from "./data/mockData";
import { Assets } from "./pages/Assets";
import { Consumables } from "./pages/Consumables";
import { Dashboard } from "./pages/Dashboard";
import { InventoryCount } from "./pages/InventoryCount";
import { Movements } from "./pages/Movements";
import { Reservations } from "./pages/Reservations";
import { Settings } from "./pages/Settings";

const App = () => {
  const [selectedLocation, setSelectedLocation] = useState("all");

  return (
    <Layout
      locations={locations}
      selectedLocation={selectedLocation}
      onLocationChange={setSelectedLocation}
    >
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/consumables" element={<Consumables />} />
        <Route path="/movements" element={<Movements />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/inventory-count" element={<InventoryCount />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  );
};

export default App;
