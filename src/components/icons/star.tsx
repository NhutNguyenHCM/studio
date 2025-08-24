"use client";
import type { SVGProps } from 'react';

export function StarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12 .587l3.668 7.568L24 9.748l-6 5.845L19.335 24 12 19.925 4.665 24 6 15.593 0 9.748l8.332-1.593L12 .587z" />
    </svg>
  );
}
