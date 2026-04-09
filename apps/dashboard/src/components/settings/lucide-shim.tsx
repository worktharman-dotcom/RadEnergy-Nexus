import type { SVGProps } from "react";

function S(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}

export function Link2(props: SVGProps<SVGSVGElement>) {
  return (
    <S {...props}>
      <path d="M9 17H7A5 5 0 0 1 7 7h2" />
      <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
      <line x1="8" x2="16" y1="12" y2="12" />
    </S>
  );
}

export function RefreshCw(props: SVGProps<SVGSVGElement>) {
  return (
    <S {...props}>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </S>
  );
}

export function Activity(props: SVGProps<SVGSVGElement>) {
  return (
    <S {...props}>
      <path d="M22 12h-4l-3 9L9 3 6 12H2" />
    </S>
  );
}

export function Bell(props: SVGProps<SVGSVGElement>) {
  return (
    <S {...props}>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </S>
  );
}

export function Settings2(props: SVGProps<SVGSVGElement>) {
  return (
    <S {...props}>
      <path d="M20 7h-9" />
      <path d="M14 17H5" />
      <circle cx="17" cy="17" r="3" />
      <circle cx="7" cy="7" r="3" />
    </S>
  );
}

export function Plug(props: SVGProps<SVGSVGElement>) {
  return (
    <S {...props}>
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
    </S>
  );
}

export function Shield(props: SVGProps<SVGSVGElement>) {
  return (
    <S {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </S>
  );
}

export function X(props: SVGProps<SVGSVGElement>) {
  return (
    <S {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </S>
  );
}
