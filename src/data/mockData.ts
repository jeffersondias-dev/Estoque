import { Asset, Category, Consumable, Location, Model, Movement, Reservation } from "../types";

export const locations: Location[] = [
  { id: "loc-sp", name: "São Paulo DC", code: "SP" },
  { id: "loc-mg", name: "Belo Horizonte Hub", code: "MG" },
  { id: "loc-rj", name: "Rio de Janeiro Edge", code: "RJ" }
];

export const categories: Category[] = [
  { id: "cat-router", name: "Routers" },
  { id: "cat-switch", name: "Switches" },
  { id: "cat-server", name: "Servers" },
  { id: "cat-notebook", name: "Notebooks" },
  { id: "cat-optics", name: "Optics" },
  { id: "cat-peripherals", name: "Peripherals" }
];

export const models: Model[] = [
  { id: "model-rtx1000", name: "RTX 1000", manufacturer: "NovaLink", categoryId: "cat-router" },
  { id: "model-sw48", name: "SwitchCore 48", manufacturer: "FiberGrid", categoryId: "cat-switch" },
  { id: "model-edge", name: "EdgePro S", manufacturer: "NeutralNet", categoryId: "cat-server" },
  { id: "model-notebook", name: "FieldBook X", manufacturer: "Comutech", categoryId: "cat-notebook" }
];

export const assets: Asset[] = [
  {
    id: "asset-1",
    serialNumber: "SW48-23-00091",
    assetTag: "SW-SP-0091",
    modelId: "model-sw48",
    locationId: "loc-sp",
    status: "Available",
    lastMovementAt: "2024-06-12T14:32:00Z"
  },
  {
    id: "asset-2",
    serialNumber: "RTX1K-23-10455",
    assetTag: "RT-RJ-0455",
    modelId: "model-rtx1000",
    locationId: "loc-rj",
    status: "InTransit",
    lastMovementAt: "2024-06-15T10:12:00Z"
  },
  {
    id: "asset-3",
    serialNumber: "FBX-24-33012",
    assetTag: "NB-MG-3012",
    modelId: "model-notebook",
    locationId: "loc-mg",
    status: "Reserved",
    lastMovementAt: "2024-06-18T09:00:00Z"
  },
  {
    id: "asset-4",
    serialNumber: "EDGE-24-22211",
    assetTag: "SV-SP-2211",
    modelId: "model-edge",
    locationId: "loc-sp",
    status: "Maintenance",
    lastMovementAt: "2024-06-20T17:45:00Z"
  }
];

export const consumables: Consumable[] = [
  {
    id: "cons-sfp",
    name: "SFP+ 10G SR",
    categoryId: "cat-optics",
    minStock: 20,
    locations: {
      "loc-sp": 48,
      "loc-mg": 18,
      "loc-rj": 12
    }
  },
  {
    id: "cons-cat6",
    name: "CAT6 Patch Cable 2m",
    categoryId: "cat-peripherals",
    minStock: 60,
    locations: {
      "loc-sp": 140,
      "loc-mg": 72,
      "loc-rj": 32
    }
  },
  {
    id: "cons-mouse",
    name: "Wireless Mouse",
    categoryId: "cat-peripherals",
    minStock: 30,
    locations: {
      "loc-sp": 28,
      "loc-mg": 22,
      "loc-rj": 26
    }
  }
];

export const movements: Movement[] = [
  {
    id: "mv-001",
    type: "Transfer",
    itemName: "SwitchCore 48",
    quantity: 2,
    fromLocationId: "loc-sp",
    toLocationId: "loc-rj",
    performedBy: "Ana Costa",
    status: "Completed",
    occurredAt: "2024-06-19T08:30:00Z"
  },
  {
    id: "mv-002",
    type: "Entry",
    itemName: "SFP+ 10G SR",
    quantity: 24,
    toLocationId: "loc-mg",
    performedBy: "Lucas Meireles",
    status: "Completed",
    occurredAt: "2024-06-18T14:10:00Z"
  },
  {
    id: "mv-003",
    type: "Reserve",
    itemName: "FieldBook X",
    quantity: 1,
    toLocationId: "loc-mg",
    performedBy: "Paula Reis",
    status: "Pending",
    occurredAt: "2024-06-18T16:05:00Z"
  },
  {
    id: "mv-004",
    type: "Adjustment",
    itemName: "CAT6 Patch Cable 2m",
    quantity: -12,
    toLocationId: "loc-rj",
    performedBy: "Thiago Lima",
    status: "Completed",
    occurredAt: "2024-06-17T09:45:00Z"
  }
];

export const reservations: Reservation[] = [
  {
    id: "res-100",
    requester: "Carolina Mendes",
    itemName: "RTX 1000",
    quantity: 1,
    locationId: "loc-sp",
    status: "Approved",
    expiresAt: "2024-07-01T23:59:00Z"
  },
  {
    id: "res-101",
    requester: "Daniel Souza",
    itemName: "SFP+ 10G SR",
    quantity: 6,
    locationId: "loc-rj",
    status: "Pending",
    expiresAt: "2024-06-25T12:00:00Z"
  }
];
