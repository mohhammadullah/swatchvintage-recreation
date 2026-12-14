import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

function base(props: P): P {
  return {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    ...props,
  };
}

export function SearchIcon(props: P) {
  return (
    <svg {...base(props)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function UserIcon(props: P) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
    </svg>
  );
}

export function HeartIcon(props: P & { filled?: boolean }) {
  const { filled, ...rest } = props;
  return (
    <svg {...base({ fill: filled ? "currentColor" : "none", ...rest })}>
      <path d="M12 20.5C7 16.5 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.2-9 11.2Z" />
    </svg>
  );
}

export function BagIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M5 8h14l-1.2 12a1.8 1.8 0 0 1-1.8 1.6H8A1.8 1.8 0 0 1 6.2 20L5 8Z" />
      <path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" />
    </svg>
  );
}

export function ChevronDownIcon(props: P) {
  return (
    <svg {...base({ strokeWidth: 2.2, ...props })}>
      <path d="m5 9 7 7 7-7" />
    </svg>
  );
}

export function ChevronLeftIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="m15 5-7 7 7 7" />
    </svg>
  );
}

export function ChevronRightIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

export function ArrowRightIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export function ArrowUpIcon(props: P) {
  return (
    <svg {...base({ strokeWidth: 2.2, ...props })}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

export function MenuIcon(props: P) {
  return (
    <svg {...base({ strokeWidth: 2, ...props })}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function XIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function HomeIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 9.5V20h12V9.5" />
    </svg>
  );
}

export function GridIcon(props: P) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function TrashIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m3 0-1 13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1L6 7" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

export function CheckIcon(props: P) {
  return (
    <svg {...base({ strokeWidth: 2.4, ...props })}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function MailIcon(props: P) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

export function StarIcon(props: P) {
  return (
    <svg {...base({ fill: "currentColor", stroke: "none", ...props })}>
      <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3-1.1-6.4L.4 9.4l6.5-.9L12 2.6Z" transform="scale(0.92) translate(0.5,0.5)" />
    </svg>
  );
}

export function FacebookIcon(props: P) {
  return (
    <svg {...base({ fill: "currentColor", stroke: "none", ...props })}>
      <path d="M14.5 21v-7h2.6l.4-3h-3V9.1c0-.9.3-1.5 1.6-1.5h1.5V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9V11H8.9v3h2.6v7h3Z" />
    </svg>
  );
}

export function InstagramIcon(props: P) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ClockDashedIcon(props: P) {
  return (
    <svg {...base({ strokeWidth: 1.4, ...props })}>
      <circle cx="32" cy="32" r="26" strokeDasharray="3 5" />
      <circle cx="32" cy="32" r="19" />
      <path d="M32 32V19M32 32l9 6" />
      <path d="M32 6v4M32 54v4M6 32h4M54 32h4" />
    </svg>
  );
}

/* --- large line icons for the icon-box / trust sections (64 viewBox) --- */

function big(props: P): P {
  return {
    width: 64,
    height: 64,
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "#E40101",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    ...props,
  };
}

export function GiftIcon(props: P) {
  return (
    <svg {...big(props)}>
      <rect x="8" y="14" width="48" height="42" rx="7" />
      <path d="M8 28h48M32 14v42" />
      <path d="M32 14c-6 0-9-2.6-9-5.4C23 6 25 4 27.6 4 31 4 32 9 32 14Zm0 0c6 0 9-2.6 9-5.4C41 6 39 4 36.4 4 33 4 32 9 32 14Z" />
    </svg>
  );
}

export function OrbitIcon(props: P) {
  return (
    <svg {...big(props)}>
      <ellipse cx="32" cy="34" rx="26" ry="10" transform="rotate(-24 32 34)" />
      <circle cx="32" cy="34" r="10" />
      <path d="M42 24l1.2 3 3.3.4-2.4 2.2.6 3.2-2.7-1.6-2.8 1.6.6-3.2-2.4-2.2 3.3-.4L42 24Z" fill="#E40101" stroke="none" />
    </svg>
  );
}

export function FlowerIcon(props: P) {
  return (
    <svg {...big(props)}>
      <path d="M32 6c4 5 4 11 0 16-4-5-4-11 0-16Zm0 52c-4-5-4-11 0-16 4 5 4 11 0 16ZM6 32c5-4 11-4 16 0-5 4-11 4-16 0Zm52 0c-5 4-11 4-16 0 5-4 11-4 16 0ZM14 14c6 1 10 5 11 11-6-1-10-5-11-11Zm36 36c-6-1-10-5-11-11 6 1 10 5 11 11ZM50 14c-1 6-5 10-11 11 1-6 5-10 11-11ZM14 50c1-6 5-10 11-11-1 6-5 10-11 11Z" />
      <circle cx="32" cy="32" r="5" />
    </svg>
  );
}

export function BoxIcon(props: P) {
  return (
    <svg {...big(props)}>
      <path d="M32 8 56 20v24L32 56 8 44V20L32 8Z" />
      <path d="M8 20l24 12 24-12M32 32v24" />
    </svg>
  );
}

export function StarsIcon(props: P) {
  return (
    <svg {...big(props)}>
      <path d="M20 10l2.2 4.8 5.3.6-3.9 3.6 1.1 5.2L20 21.6l-4.7 2.6 1.1-5.2-3.9-3.6 5.3-.6L20 10Z" fill="#E40101" fillOpacity="0.15" />
      <path d="M42 6l1.8 4 4.4.5-3.2 3 .9 4.3L42 15.5l-3.9 2.3.9-4.3-3.2-3 4.4-.5L42 6Z" fill="#E40101" fillOpacity="0.15" />
      <path d="M14 38c6-4 12-6 18-6s12 2 18 6" />
      <path d="M17 47c5-3.4 10-5 15-5s10 1.6 15 5" />
    </svg>
  );
}

export function BadgeCheckIcon(props: P) {
  return (
    <svg {...big(props)}>
      <path d="M32 6l6.5 4.8 8-.7 2.4 7.7 7 3.9-3.2 7.4 3.2 7.4-7 3.9-2.4 7.7-8-.7L32 52l-6.5-4.6-8 .7-2.4-7.7-7-3.9 3.2-7.4-3.2-7.4 7-3.9 2.4-7.7 8 .7L32 6Z" />
      <path d="m24 32 5.5 5.5L41 26" />
    </svg>
  );
}

export function CardIcon(props: P) {
  return (
    <svg {...big(props)}>
      <rect x="6" y="16" width="52" height="34" rx="7" />
      <path d="M6 27h52" />
      <path d="M15 41h10" />
    </svg>
  );
}

export function ChatIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z" />
    </svg>
  );
}
