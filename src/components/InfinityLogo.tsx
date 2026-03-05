import React from 'react';

type InfinityLogoProps = React.ComponentProps<'svg'> & {
  primaryColor?: string;
  secondaryColor?: string;
  leafColors?: [string, string, string];
};

export function InfinityLogo({
  className,
  primaryColor = '#10B981',
  secondaryColor = '#F59E0B',
  opacity = 1,
  leafColors,
  ...props
}: InfinityLogoProps) {
  const l1 = leafColors ? leafColors[0] : primaryColor;
  const l2 = leafColors ? leafColors[1] : primaryColor;
  const l3 = leafColors ? leafColors[2] : primaryColor;

  const op1 = leafColors ? 1 : 1;
  const op2 = leafColors ? 1 : 0.7;
  const op3 = leafColors ? 1 : 0.4;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
      {...props}
    >
      <circle
        cx="50"
        cy="50"
        r="35"
        stroke={secondaryColor}
        strokeWidth="4"
        strokeOpacity="0.8"
        strokeDasharray="10 5"
        className="animate-spin-slow origin-center"
      />
      <path
        d="M50 50C50 50 50 20 80 20C80 50 50 50 50 50Z"
        fill={l1}
        fillOpacity={op1}
      />
      <path
        d="M50 50C50 50 20 50 20 20C20 20 50 20 50 50Z"
        fill={l2}
        fillOpacity={op2}
      />
      <path
        d="M50 50C50 50 50 80 20 80C20 50 50 50 50 50Z"
        fill={l3}
        fillOpacity={op3}
      />
    </svg>
  );
}
