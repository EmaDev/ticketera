import React from 'react';

export const SegurarseLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 24" fill="currentColor" {...props}>
    <text
      x="0"
      y="18"
      fontFamily="Arial, sans-serif"
      fontSize="22"
      fontWeight="bold"
      fill="currentColor"
    >
      Segurarse
    </text>
    <path
      d="M88,3 a10,10 0 0,1 0,18 a10,10 0 0,1 0,-18 M88,5 a8,8 0 0,0 0,14 a8,8 0 0,0 0,-14 M84,11 l4,4 l4,-4"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
