import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-BeA6G48L.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
];
const Maximize2 = createLucideIcon("maximize-2", __iconNode);
function PriceDisplay({
  amount,
  currency = "TBK",
  size = "md",
  className = ""
}) {
  const sizeClasses = {
    sm: "text-sm font-mono font-semibold",
    md: "text-base font-mono font-bold",
    lg: "text-xl font-mono font-bold"
  };
  const formatted = Number(amount).toLocaleString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `${sizeClasses[size]} text-secondary ${className}`, children: [
    formatted,
    " ",
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal text-xs", children: currency })
  ] });
}
const statusConfig = {
  Available: {
    label: "Available",
    className: "status-available"
  },
  Pending: {
    label: "Pending",
    className: "status-pending"
  },
  Sold: {
    label: "Sold",
    className: "status-sold"
  },
  Rejected: {
    label: "Rejected",
    className: "status-badge bg-muted text-muted-foreground"
  }
};
function StatusBadge({ status, className = "" }) {
  const config = statusConfig[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${config.className} ${className}`, children: config.label });
}
export {
  MapPin as M,
  PriceDisplay as P,
  StatusBadge as S,
  Maximize2 as a
};
