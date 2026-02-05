import clsx from "clsx";
import { AssetStatus } from "../types";

const statusStyles: Record<AssetStatus, string> = {
  Available: "status-pill status-available",
  Reserved: "status-pill status-reserved",
  InUse: "status-pill status-inuse",
  InTransit: "status-pill status-intransit",
  Maintenance: "status-pill status-maintenance",
  Retired: "status-pill status-retired"
};

export const StatusPill = ({ status }: { status: AssetStatus }) => (
  <span className={clsx(statusStyles[status])}>{status}</span>
);
