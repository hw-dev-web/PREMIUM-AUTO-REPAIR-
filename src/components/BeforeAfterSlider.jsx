import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({ item }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#E6E6E2]">
        <img
          src={item.afterImage}
          alt={item.afterAlt}
          className="h-full w-full object-cover select-none"
          loading="lazy"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={item.beforeAlt}
            className={`h-full w-full object-cover select-none ${
              item.simulateBefore ? 'grayscale-[65%] contrast-[0.82] brightness-[0.92] sepia-[12%]' : ''
            }`}
            loading="lazy"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#16181A] text-white">
            <MoveHorizontal className="h-5 w-5" strokeWidth={1.75} />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Geser untuk membandingkan foto sebelum dan sesudah: ${item.title}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPosition(100)}
            className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
              position >= 85
                ? 'bg-[#16181A] text-white'
                : 'bg-[#E9E9E5] text-[#141618] hover:bg-[#DCDCD6]'
            }`}
          >
            Sebelum
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
              position > 15 && position < 85
                ? 'bg-[#16181A] text-white'
                : 'bg-[#E9E9E5] text-[#141618] hover:bg-[#DCDCD6]'
            }`}
          >
            Perbandingan 50/50
          </button>
          <button
            type="button"
            onClick={() => setPosition(0)}
            className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
              position <= 15
                ? 'bg-[#16181A] text-white'
                : 'bg-[#E9E9E5] text-[#141618] hover:bg-[#DCDCD6]'
            }`}
          >
            Sesudah
          </button>
        </div>

        <p className="text-sm text-[#555C63]">
          Geser gambar atau gunakan tombol di atas untuk membandingkan hasil.
        </p>
      </div>
    </div>
  );
}
