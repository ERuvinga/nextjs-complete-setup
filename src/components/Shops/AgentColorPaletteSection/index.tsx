import React from 'react';

const PALETTE = [
  // Declic Core
  '#0055FF',
  '#00B4FF',
  '#22C55E',
  '#0E7490',
  '#1E40AF',
  '#38BDF8',
  '#4ADE80',
  '#FACC15',

  // Variations Bleues
  '#1D4ED8', // Blue bold
  '#3B82F6', // Standard blue
  '#60A5FA', // Soft blue
  '#93C5FD', // Pastel blue
  '#0A369D', // Deep navy
  '#1B6CE5', // Bright electric blue
  '#0096FF', // Light electric blue
  '#89CFF0', // Baby blue
];

// constants and types
interface InputPaletteColorDatas {
  onSelect: (value: string) => void;
  selected: string;
}

export default function ColorPalettePicker({
  selected,
  onSelect,
}: InputPaletteColorDatas) {
  return (
    <div className='w-full max-w-[400px] gap-2 flex flex-wrap items-center'>
      {PALETTE.map((color) => (
        <div
          key={color}
          onClick={() => onSelect(color)}
          className={`${
            selected === color
              ? 'relative shadow-md border-2 border-brand-neutral-50/50 dark:border-brand-accent-100/70'
              : 'border-none'
          } w-[40px] h-[40px] min-w-[40px] rounded-[8px] transition-all duration-300`}
          style={{
            backgroundColor: color,
          }}
        >
          {selected === color && (
            <div className='w-[15px] h-[15px] rounded-3xl bg-brand-success-400 border border-white dark:border-brand-neutral-700 absolute -right-1 -top-2' />
          )}
        </div>
      ))}
    </div>
  );
}
