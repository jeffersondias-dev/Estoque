export type Location = {
  id: string;
  name: string;
  code: string;
};

export type Category = {
  id: string;
  name: string;
};

export type Model = {
  id: string;
  name: string;
  manufacturer: string;
  categoryId: string;
};

export type AssetStatus =
  | "Available"
  | "Reserved"
  | "InUse"
  | "InTransit"
  | "Maintenance"
  | "Retired";

export type Asset = {
  id: string;
  serialNumber: string;
  assetTag: string;
  modelId: string;
  locationId: string;
  status: AssetStatus;
  lastMovementAt: string;
};

export type Consumable = {
  id: string;
  name: string;
  categoryId: string;
  minStock: number;
  locations: Record<string, number>;
};

export type MovementType =
  | "Entry"
  | "Exit"
  | "Transfer"
  | "Adjustment"
  | "WriteOff"
  | "Reserve"
  | "CancelReserve";

export type Movement = {
  id: string;
  type: MovementType;
  itemName: string;
  quantity: number;
  fromLocationId?: string;
  toLocationId?: string;
  performedBy: string;
  status: "Completed" | "Pending";
  occurredAt: string;
};

export type Reservation = {
  id: string;
  requester: string;
  itemName: string;
  quantity: number;
  locationId: string;
  status: "Pending" | "Approved" | "Separated" | "Expired" | "Rejected";
  expiresAt: string;
};
