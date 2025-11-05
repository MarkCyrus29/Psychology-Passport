import React from "react";

type Props = {
  width?: number;
  height?: number;
  className?: string;
};

// A simple component that renders 6 cloud SVGs arranged in a 2x3 grid.
// Each cloud is composed of a subtle bottom shadow (light gray) and the white cloud shape above it.
// The shapes are handcrafted to resemble the provided image.

const CloudSet: React.FC<Props> = ({ width = 800, height = 800, className }) => {
  const viewBoxW = 800;
  const viewBoxH = 800;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${viewBoxW} ${viewBoxH}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* background */}
      <rect width="100%" height="100%" fill="#2FC0F0" />

      {/* definitions - common cloud style */}
      <defs>
        <filter id="soft-shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="6" stdDeviation="3" floodColor="#e6eef2" floodOpacity="1" />
        </filter>
      </defs>

      {/* Grid positions for clouds (two columns, three rows) */}

      {/* Cloud 1 (top-left) */}
      <g transform="translate(70,60)">
        <g filter="url(#soft-shadow)">
          <path
            d="M80 120
              c-42 0-48-22-48-32
              c0-18 24-48 56-48
              c10 0 18 2 26 6
              c16-18 56-18 76 6
              c20 24 12 56-16 68
              c-26 10-62 10-94 0z"
            fill="#ffffff"
          />
        </g>
      </g>

      {/* Cloud 2 (top-right) */}
      <g transform="translate(420,40)">
        <g filter="url(#soft-shadow)">
          <path
            d="M110 120
              c-50 0-56-28-56-40
              c0-22 28-60 68-60
              c12 0 22 3 32 8
              c20-22 70-22 94 8
              c24 30 12 70-20 86
              c-32 16-82 16-118 6z"
            fill="#ffffff"
          />
        </g>
      </g>

      {/* Cloud 3 (middle-left) */}
      <g transform="translate(70,280)">
        <g filter="url(#soft-shadow)">
          <path
            d="M90 110
              c-36 0-40-20-40-28
              c0-16 20-44 46-44
              c8 0 14 2 20 5
              c14-16 48-16 66 6
              c18 22 10 52-14 62
              c-22 9-52 9-78-1z"
            fill="#ffffff"
          />
        </g>
      </g>

      {/* Cloud 4 (middle-right) */}
      <g transform="translate(420,270)">
        <g filter="url(#soft-shadow)">
          <path
            d="M118 110
              c-46 0-52-26-52-36
              c0-20 26-56 62-56
              c10 0 18 3 26 7
              c18-20 62-20 84 7
              c22 27 10 60-22 74
              c-28 12-70 12-98 4z"
            fill="#ffffff"
          />
        </g>
      </g>

      {/* Cloud 5 (bottom-left) */}
      <g transform="translate(60,500)">
        <g filter="url(#soft-shadow)">
          <path
            d="M90 120
              c-44 0-50-24-50-34
              c0-20 26-56 64-56
              c10 0 18 3 26 8
              c18-22 64-22 88 8
              c24 30 10 68-20 80
              c-30 12-72 12-108 0z"
            fill="#ffffff"
          />
        </g>
      </g>

      {/* Cloud 6 (bottom-right) - flatter base like the image */}
      <g transform="translate(420,480)">
        <g filter="url(#soft-shadow)">
          <path
            d="M110 120
              c-48 0-54-28-54-38
              c0-22 30-62 72-62
              c12 0 22 3 32 8
              c22-24 76-24 104 8
              c28 32 12 74-22 90
              c-36 16-86 16-132 2z"
            fill="#ffffff"
          />
          {/* add a flattened bottom to emphasize slab look */}
          <rect x="12" y="106" width="186" height="18" rx="9" fill="#ffffff" />
        </g>
      </g>

      {/* Optional thin outlines / subtle inner shading could be added, but kept minimal to match the flat vector style. */}
    </svg>
  );
};

export default CloudSet;
