import type { SVGProps } from "react";

export type BrandIconName =
  | "local"
  | "outstation"
  | "airport"
  | "oneway"
  | "roundtrip"
  | "hourly"
  | "corporate"
  | "family"
  | "pilgrimage"
  | "passengers"
  | "luggage"
  | "ac"
  | "location"
  | "pricing"
  | "safety"
  | "phone"
  | "whatsapp"
  | "route"
  | "support";

interface BrandIconProps extends SVGProps<SVGSVGElement> {
  name: BrandIconName;
  size?: number;
}

export function BrandIcon({ name, size = 28, className = "", ...rest }: BrandIconProps) {
  const baseProps = {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: `shrink-0 transition-transform duration-300 ease-out group-hover:scale-105 ${className}`,
    "aria-hidden": true as const,
    ...rest,
  };

  switch (name) {
    case "local":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#071C35" />
          <path d="M7 19L9.5 13H22.5L25 19V22H7V19Z" fill="#FFFFFF" />
          <path d="M10.5 14.5H21.5L23 18H9L10.5 14.5Z" fill="#10365C" />
          <rect x="13" y="10" width="6" height="2.5" rx="1" fill="#F56B16" />
          <circle cx="10.5" cy="22" r="2.2" fill="#F56B16" />
          <circle cx="21.5" cy="22" r="2.2" fill="#F56B16" />
        </svg>
      );
    case "outstation":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#10365C" />
          <path d="M5 24L13 11L19 18L23 13L27 24H5Z" fill="#071C35" />
          <path d="M10 25C13 21 18 19 25 18" stroke="#F56B16" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="23" cy="9" r="2.5" fill="#F56B16" />
        </svg>
      );
    case "airport":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#071C35" />
          <path d="M24 9L17 13L11 10L9 12L14 16L11 20L8 19L7 21L11 23L13 27L15 26L14 23L18 20L22 25L24 23L21 17L25 10L24 9Z" fill="#FFFFFF" />
          <path d="M7 26H25" stroke="#F56B16" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "oneway":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#071C35" />
          <circle cx="8.5" cy="16" r="2.5" fill="#FFFFFF" />
          <path d="M12 16H23" stroke="#F56B16" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M19.5 12L24 16L19.5 20" stroke="#F56B16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "roundtrip":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#10365C" />
          <path d="M9 12H22L19 9" stroke="#F56B16" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 20H10L13 23" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "hourly":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#071C35" />
          <circle cx="16" cy="16" r="8.5" stroke="#C5CBD3" strokeWidth="2" fill="#10365C" />
          <path d="M16 11V16.5L19.5 18.5" stroke="#F56B16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "corporate":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#071C35" />
          <rect x="8" y="11" width="16" height="12" rx="2.5" fill="#FFFFFF" />
          <path d="M13 11V9C13 8.2 13.7 7.5 14.5 7.5H17.5C18.3 7.5 19 8.2 19 9V11" stroke="#F56B16" strokeWidth="2" />
          <path d="M8 16H24" stroke="#F56B16" strokeWidth="2" />
        </svg>
      );
    case "family":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#10365C" />
          <circle cx="11.5" cy="12" r="2.5" fill="#FFFFFF" />
          <circle cx="20.5" cy="12" r="2.5" fill="#FFFFFF" />
          <circle cx="16" cy="14" r="2" fill="#F56B16" />
          <path d="M7 22C7 19.2 9 17.5 11.5 17.5C14 17.5 16 19.2 16 22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 22C16 19.2 18 17.5 20.5 17.5C23 17.5 25 19.2 25 22" stroke="#F56B16" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "pilgrimage":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#071C35" />
          <path d="M16 6L19 11H13L16 6Z" fill="#F56B16" />
          <path d="M11 11H21L23 23H9L11 11Z" fill="#FFFFFF" />
          <rect x="14" y="17" width="4" height="6" rx="1" fill="#F56B16" />
        </svg>
      );
    case "passengers":
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#F4F6F9" stroke="#C5CBD3" />
          <circle cx="13" cy="12.5" r="3" fill="#071C35" />
          <path d="M8 22C8 19 10.2 17 13 17C15.8 17 18 19 18 22" stroke="#071C35" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20.5" cy="13.5" r="2.2" fill="#F56B16" />
          <path d="M18.5 21.5C18.8 19.5 20 18 21.8 18C23.5 18 24.5 19.3 24.5 21.5" stroke="#F56B16" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "luggage":
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#F4F6F9" stroke="#C5CBD3" />
          <rect x="10" y="11" width="12" height="12" rx="2" fill="#10365C" />
          <path d="M13 11V9C13 8.2 13.7 7.5 14.5 7.5H17.5C18.3 7.5 19 8.2 19 9V11" stroke="#F56B16" strokeWidth="2" />
          <line x1="13.5" y1="13.5" x2="13.5" y2="20.5" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="18.5" y1="13.5" x2="18.5" y2="20.5" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
    case "ac":
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#EFF6FF" stroke="#BAE6FD" />
          <path d="M16 7V25M8.2 11.5L23.8 20.5M23.8 11.5L8.2 20.5" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.5" fill="#F56B16" />
        </svg>
      );
    case "location":
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#FFF7ED" stroke="#FDBA74" />
          <path d="M16 7C12.1 7 9 10 9 13.8C9 18.8 16 25.5 16 25.5C16 25.5 23 18.8 23 13.8C23 10 19.9 7 16 7Z" fill="#F56B16" />
          <circle cx="16" cy="13.8" r="2.8" fill="#FFFFFF" />
        </svg>
      );
    case "pricing":
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#071C35" />
          <path d="M11 10.5H21M11 14.5H21M14.5 10.5C17 10.5 18.5 12 18.5 14C18.5 16.5 16.5 18 13.5 18L19.5 23.5" stroke="#F56B16" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "safety":
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#071C35" />
          <path d="M16 7L23 10V15.5C23 20.2 19.8 23.8 16 25.5C12.2 23.8 9 20.2 9 15.5V10L16 7Z" fill="#10365C" stroke="#C5CBD3" strokeWidth="1.5" />
          <path d="M12.5 16.2L15 18.7L20 13.5" stroke="#25D366" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "phone":
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#F56B16" />
          <path d="M11.5 10.5C11.5 10 12 9.5 12.6 9.5H14.5C15 9.5 15.4 9.8 15.5 10.3L16 12.5C16.1 13 15.9 13.4 15.5 13.7L14.3 14.6C15.1 16.2 16.3 17.4 17.9 18.2L18.8 17C19.1 16.6 19.5 16.4 20 16.5L22.2 17C22.7 17.1 23 17.5 23 18V19.9C23 20.5 22.5 21 22 21C16.2 21 11.5 16.3 11.5 10.5Z" fill="#FFFFFF" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#25D366" />
          <path d="M16 8.5C11.9 8.5 8.5 11.8 8.5 15.9C8.5 17.4 8.9 18.8 9.7 20L8.8 23.3L12.2 22.4C13.3 23.1 14.6 23.4 16 23.4C20.1 23.4 23.5 20.1 23.5 16C23.5 11.9 20.1 8.5 16 8.5ZM19.8 19.1C19.6 19.6 18.8 20 18.2 20.1C17.7 20.2 17.1 20.2 16.3 19.9C15.9 19.8 15.3 19.6 14.6 19.3C12.7 18.4 11.5 16.5 11.4 16.4C11.3 16.2 10.6 15.3 10.6 14.3C10.6 13.3 11.1 12.9 11.3 12.7C11.5 12.5 11.7 12.4 11.9 12.4H12.4C12.6 12.4 12.8 12.4 13 12.9C13.2 13.4 13.7 14.5 13.7 14.6C13.8 14.7 13.8 14.9 13.7 15.1C13.6 15.3 13.5 15.4 13.3 15.6C13.1 15.8 13 15.9 13.2 16.2C13.4 16.5 14 17.4 14.9 18.2C16 19.1 16.9 19.4 17.2 19.5C17.5 19.6 17.7 19.6 17.9 19.4C18.1 19.2 18.6 18.6 18.8 18.3C19 18.1 19.2 18.1 19.5 18.2C19.8 18.3 20.8 18.8 21.1 19C21.3 19.1 21.5 19.2 21.5 19.3C21.5 19.5 21.5 19.9 19.8 19.1Z" fill="#FFFFFF" />
        </svg>
      );
    case "route":
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#10365C" />
          <circle cx="9.5" cy="21.5" r="2.5" fill="#25D366" />
          <circle cx="22.5" cy="10.5" r="2.5" fill="#F56B16" />
          <path d="M11.5 20C15 19 13 13 20 11.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2 3" />
        </svg>
      );
    case "support":
    default:
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#071C35" />
          <path d="M9.5 16.5V15C9.5 11.4 12.4 8.5 16 8.5C19.6 8.5 22.5 11.4 22.5 15V16.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="8" y="15" width="3.5" height="6" rx="1.5" fill="#F56B16" />
          <rect x="20.5" y="15" width="3.5" height="6" rx="1.5" fill="#F56B16" />
          <path d="M16 22.5H19.5C20.6 22.5 21.5 21.6 21.5 20.5" stroke="#C5CBD3" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
