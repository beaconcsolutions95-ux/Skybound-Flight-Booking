import type { ReactNode } from "react";

// Restrict icon names to the supported SVG symbols.
type IconName =
  | "arrow"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "mail"
  | "menu"
  | "plane"
  | "search"
  | "swap"
  | "user"
  | "users";

// Reusable decorative SVG icons; aria-hidden avoids redundant screen-reader output.
export default function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    calendar: (
      <>
        <path d="M6 3v3m12-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    plane: (
      <path d="m3 14 7.5-1.5V7.2c0-1.8.7-4.7 1.5-4.7s1.5 2.9 1.5 4.7v5.3L21 14v2l-7.5-.5V19l2 1v1.5L12 21l-3.5.5V20l2-1v-3.5L3 16v-2Z" />
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    swap: <path d="m7 7-3 3 3 3m-3-3h14m-1 1 3 3-3 3m3-3H6" />,
    user: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 21c.5-4 2.8-6 7-6s6.5 2 7 6" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 19c.4-3.7 2.4-5.5 6-5.5s5.6 1.8 6 5.5M15 5.5a3 3 0 0 1 0 5.5m1.5 2.6c2.7.5 4.2 2.3 4.5 5.4" />
      </>
    ),
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
