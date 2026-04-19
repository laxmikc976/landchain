import type { ParcelStatus } from "../types";

interface StatusBadgeProps {
  status: ParcelStatus;
  className?: string;
}

const statusConfig: Record<ParcelStatus, { label: string; className: string }> =
  {
    Available: {
      label: "Available",
      className: "status-available",
    },
    Pending: {
      label: "Pending",
      className: "status-pending",
    },
    Sold: {
      label: "Sold",
      className: "status-sold",
    },
    Rejected: {
      label: "Rejected",
      className: "status-badge bg-muted text-muted-foreground",
    },
  };

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span className={`${config.className} ${className}`}>{config.label}</span>
  );
}
