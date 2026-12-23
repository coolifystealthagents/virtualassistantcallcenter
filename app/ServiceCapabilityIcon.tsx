import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  building: <><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2M10 21v-3h4v3"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2m-8 3h2"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  headset: <><path d="M3 14v-3a9 9 0 0 1 18 0v3M3 14a2 2 0 0 1 2-2h2v7H5a2 2 0 0 1-2-2zm18 0a2 2 0 0 0-2-2h-2v7h2a2 2 0 0 0 2-2zM17 19v1a2 2 0 0 1-2 2h-3"/></>,
  medical: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 7v10m-5-5h10"/></>,
  package: <><path d="m12 3 9 5v9l-9 5-9-5V8zM3 8l9 5 9-5m-9 5v9m-4.5-16 9 5"/></>,
  phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2A18 18 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2.1L7.7 10a14 14 0 0 0 6.3 6.3l1.2-1.3a2 2 0 0 1 2.1-.6l3 .5a2 2 0 0 1 1.7 2z"/></>,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5M5 9a8 8 0 0 1 13-4l2 3M19 15a8 8 0 0 1-13 4l-2-3"/></>,
};

const serviceIcons: Record<string, string> = {
  "inbound-customer-calls": "headset",
  "outbound-lead-qualification": "phone",
  "appointment-setting": "calendar",
  "after-hours-answering": "clock",
  "order-status-calls": "package",
  "patient-scheduling": "medical",
  "real-estate-lead-intake": "building",
  "customer-win-back-calls": "refresh"
};

export function ServiceCapabilityIcon({ item }: { item: string }) {
  const shape = shapes[serviceIcons[item]];
  if (!shape) return null;
  return (
    <svg data-home-service-icon="" aria-hidden="true" focusable="false"
      width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      style={{ width: 24, height: 24, flex: "0 0 24px", marginTop: 1 }}>
      {shape}
    </svg>
  );
}
