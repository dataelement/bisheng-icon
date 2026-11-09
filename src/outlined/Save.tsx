import { forwardRef } from 'react';
import type { IconProps } from '../types';

const Save = forwardRef<SVGSVGElement, IconProps>(
  ({ size = 24, color = 'currentColor', strokeWidth = 2, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      color={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 4.5C3 3.67158 3.67158 3 4.5 3H17.1407L21 6.60325V19.5C21 20.3285 20.3285 21 19.5 21H4.5C3.67158 21 3 20.3285 3 19.5V4.5Z" strokeLinejoin="round" stroke="currentColor"/>
<path d="M12.0042 3L12 6.6923C12 6.86225 11.7761 7 11.5 7H7.5C7.22385 7 7 6.86225 7 6.6923V3H12.0042Z" strokeLinejoin="round" stroke="currentColor"/>
<path d="M4.5 3H17.1407" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor"/>
<path d="M7 13H17" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor"/>
<path d="M7 17H12.0042" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor"/>
    </svg>
  )
);

Save.displayName = 'Save';
export default Save;
