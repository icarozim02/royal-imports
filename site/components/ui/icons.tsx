import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 20, ...rest }: IconProps): SVGProps<SVGSVGElement> {
  return { width: size, height: size, "aria-hidden": true, focusable: false, ...rest };
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...base(props)}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35Zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.37l-.36-.22-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z" />
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ArrowIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...stroke} {...base(props)}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...stroke} {...base(props)}>
      <path d="M12 4v15M6 13l6 6 6-6" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...stroke} {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return <svg viewBox="0 0 24 24" {...stroke} {...base(props)}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>;
}

export function SealIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" {...stroke} {...base(props)}>
      <path d="M16 3.5 19 6l3.9-.4 1 3.8 3.4 2-1.4 3.6 1.4 3.6-3.4 2-1 3.8L19 24l-3 2.5L13 24l-3.9.4-1-3.8-3.4-2L6.1 15 4.7 11.4l3.4-2 1-3.8L13 6Z" />
      <path d="m11.5 15.2 3.2 3.1 5.8-6" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" {...stroke} {...base(props)}>
      <rect x="7" y="14" width="18" height="13" rx="1.5" />
      <path d="M11 14v-3.5a5 5 0 0 1 10 0V14M16 19.5v3" />
    </svg>
  );
}

export function ParcelIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" {...stroke} {...base(props)}>
      <path d="M5 10.5 16 5l11 5.5v11L16 27 5 21.5Z" />
      <path d="M5 10.5 16 16l11-5.5M16 16v11M10.5 7.8l11 5.5" />
    </svg>
  );
}

export function StoreIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" {...stroke} {...base(props)}>
      <path d="M5 12 7 5h18l2 7M5 12h22M5 12c0 2 1.6 3.5 3.7 3.5S12.3 14 12.3 12c0 2 1.6 3.5 3.7 3.5s3.7-1.5 3.7-3.5c0 2 1.6 3.5 3.6 3.5S27 14 27 12" />
      <path d="M7 15.3V27h18V15.3M13 27v-7h6v7" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...stroke} {...base(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
