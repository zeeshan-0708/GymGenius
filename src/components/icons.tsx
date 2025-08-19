import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" />
      <path d="M12 6H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
      <path d="M18 10h2" />
      <path d="M18 14h2" />
      <path d="M4 10h2" />
      <path d="M4 14h2" />
    </svg>
  );
}
