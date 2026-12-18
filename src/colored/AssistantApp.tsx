import { forwardRef } from 'react';
import type { IconProps } from '../types';

const AssistantApp = forwardRef<SVGSVGElement, IconProps>(
  ({ size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 26 26"
      {...props}
    >
      <path d="M1.22754 12.7637C1.22754 7.07013 5.84308 2.45459 11.5366 2.45459V2.45459C17.2302 2.45459 21.8457 7.07013 21.8457 12.7637V12.7637C21.8457 18.4572 17.2302 23.0728 11.5366 23.0728V23.0728C5.84308 23.0728 1.22754 18.4572 1.22754 12.7637V12.7637Z" fill="url(#paint0_linear_330730_392)"/>
<g filter="url(#filter0_f_330730_392)">
<path d="M2.7002 12.7636C2.7002 7.20566 7.20584 2.70001 12.7638 2.70001V2.70001C18.3218 2.70001 22.8275 7.20566 22.8275 12.7636V12.7636C22.8275 18.3216 18.3218 22.8273 12.7638 22.8273V22.8273C7.20584 22.8273 2.7002 18.3216 2.7002 12.7636V12.7636Z" fill="url(#paint1_linear_330730_392)"/>
</g>
<g filter="url(#filter1_f_330730_392)">
<ellipse cx="12.2729" cy="12.7637" rx="8.1" ry="7.85455" fill="#FF7618" fillOpacity="0.32"/>
</g>
<path d="M10.113 12.6041C10.6711 12.6041 11.1234 12.1517 11.1234 11.5936C11.1234 11.0356 10.6711 10.5832 10.113 10.5832C9.55493 10.5832 9.10254 11.0356 9.10254 11.5936C9.10254 12.1517 9.55493 12.6041 10.113 12.6041Z" fill="white"/>
<path d="M13.9416 12.6041C14.4997 12.6041 14.9521 12.1517 14.9521 11.5936C14.9521 11.0356 14.4997 10.5832 13.9416 10.5832C13.3835 10.5832 12.9312 11.0356 12.9312 11.5936C12.9312 12.1517 13.3835 12.6041 13.9416 12.6041Z" fill="white"/>
<path d="M13.8689 13.8717C13.9912 13.6554 14.2659 13.5796 14.4822 13.7018C14.6985 13.8241 14.7754 14.0987 14.6531 14.3151C14.4103 14.7445 13.9824 15.0277 13.53 15.2018C13.0723 15.378 12.5437 15.4606 12.0271 15.4606C11.5105 15.4606 10.982 15.378 10.5242 15.2018C10.072 15.0277 9.64486 14.7444 9.40211 14.3151C9.27987 14.0988 9.35587 13.8242 9.57203 13.7018C9.78831 13.5796 10.063 13.6556 10.1853 13.8717C10.2882 14.0538 10.5055 14.2303 10.8474 14.362C11.1839 14.4915 11.5999 14.5611 12.0271 14.5612C12.4543 14.5612 12.8703 14.4915 13.2068 14.362C13.5488 14.2303 13.766 14.0538 13.8689 13.8717Z" fill="white"/>
<defs>
<filter id="filter0_f_330730_392" x="0.000195265" y="1.21593e-05" width="25.5274" height="25.5273" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
<feFlood floodOpacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="1.35" result="effect1_foregroundBlur_330730_392"/>
</filter>
<filter id="filter1_f_330730_392" x="1.2274" y="1.96366" width="22.0911" height="21.6" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
<feFlood floodOpacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="1.47273" result="effect1_foregroundBlur_330730_392"/>
</filter>
<linearGradient id="paint0_linear_330730_392" x1="1.22754" y1="12.7637" x2="21.8457" y2="12.7637" gradientUnits="userSpaceOnUse">
<stop stopColor="#FF6D10"/>
<stop offset="0.42" stopColor="#FF8C2E" stopOpacity="0.8"/>
<stop offset="0.92" stopColor="#FFC48A" stopOpacity="0"/>
</linearGradient>
<linearGradient id="paint1_linear_330730_392" x1="2.7002" y1="12.7636" x2="22.8275" y2="12.7636" gradientUnits="userSpaceOnUse">
<stop stopColor="#FF7B1F" stopOpacity="0.84"/>
<stop offset="0.55" stopColor="#FFA852" stopOpacity="0.56"/>
<stop offset="1" stopColor="#FFD6A8" stopOpacity="0.16"/>
</linearGradient>
</defs>
    </svg>
  )
);

AssistantApp.displayName = 'AssistantApp';
export default AssistantApp;
