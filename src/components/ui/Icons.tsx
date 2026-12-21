import type { ReactNode, SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const icon = (children: ReactNode, viewBox = "0 0 24 24") =>
  function Icon(props: P) {
    return (
      <svg viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
        {children}
      </svg>
    );
  };

export const ArrowRight = icon(<path d="M4 12h16M14 6l6 6-6 6" />);
export const ChevronDown = icon(<path d="m6 9 6 6 6-6" />);
export const Heart = icon(<path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9 2.3c0 6.2-9 11.7-9 11.7Z" />);
export const User = icon(<><circle cx="12" cy="7.5" r="4.5" /><path d="M3.5 21v-1a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5v1Z" /></>);
export const MenuIcon = icon(<path d="M4 8h16M4 16h16" />);
export const CloseIcon = icon(<path d="m6 6 12 12M18 6 6 18" />);
export const Pin = icon(<><path d="M12 21.5S4.5 14.8 4.5 9.8a7.5 7.5 0 0 1 15 0c0 5-7.5 11.7-7.5 11.7Z" /><circle cx="12" cy="9.8" r="2.7" /></>);
export const Calendar = icon(<><rect x="3" y="4.5" width="18" height="16.5" rx="2.5" /><path d="M3 9.5h18M7.5 2.5v4M16.5 2.5v4" /></>);
export const People = icon(<><circle cx="8.5" cy="8" r="3.7" /><path d="M1.5 20v-1a4.5 4.5 0 0 1 4.5-4.500h5a4.5 4.5 0 0 1 4.5 4.500v1ZM15.5 4.600a3.5 3.5 0 1 1 1.3 6.700M18 14.500a4.5 4.5 0 0 1 4.5 4.500v1h-3" /></>);
export const Bed = icon(<path d="M4 13V6.500A1.5 1.5 0 0 1 5.5 5h21A1.5 1.5 0 0 1 28 6.500V13M2 20v-4.500A2.5 2.5 0 0 1 4.5 13h23a2.5 2.5 0 0 1 2.5 2.500V20M2 18h28M8 13v-1.500A1.5 1.5 0 0 1 9.5 10h4a1.5 1.5 0 0 1 1.5 1.500V13m2 0v-1.500a1.5 1.5 0 0 1 1.5-1.500h4a1.5 1.5 0 0 1 1.5 1.500V13" />, "0 0 32 24");
export const House = icon(<path d="m2.5 11.5 9.5-9 9.5 9M5 9.500V21h14V9.500M9.5 21v-6.500h5V21" />);
export const Scooter = icon(<><circle cx="7" cy="19" r="3" /><circle cx="26" cy="19" r="3" /><path d="M10 19h10c0-5 2-6.5 4.5-6.500L21.5 3H18M4 19c0-4 2-6.5 6-6.500h5.500V19M4.5 9.500H15M24.5 12.500c2.5 0 5 1.5 5.5 4" /></>, "0 0 32 24");
export const Sun = icon(<><circle cx="12" cy="12" r="4.3" /><path d="M12 1.800v2.400M12 19.800v2.400M1.8 12h2.400M19.8 12h2.400M4.8 4.800l1.7 1.700M17.5 17.500l1.7 1.700M4.8 19.200l1.7-1.700M17.5 6.500l1.7-1.7" /></>);
