// components/Blob.tsx
import { useTheme } from 'next-themes';

export default function Blob() {
  //hooks
  const { resolvedTheme } = useTheme();

  return (
    <svg
      className='absolute inset-0 w-full h-full opacity-80 rotate-[-0deg]'
      xmlns='http://www.w3.org/2000/svg'
    >
      <defs>
        <pattern
          id='grid'
          width='130'
          height='130'
          patternUnits='userSpaceOnUse'
        >
          <path
            d='M 120 0 L 0 0 0 120'
            fill='none'
            stroke={
              resolvedTheme == 'dark'
                ? 'rgba(255,255,255,0.08)'
                : 'rgba(255,255,255,0.35)'
            }
            strokeWidth='1'
          />
        </pattern>
      </defs>
      <rect
        className='transform -skew-x-[0deg]'
        width='100%'
        height='100%'
        fill='url(#grid)'
      />
    </svg>
  );
}
