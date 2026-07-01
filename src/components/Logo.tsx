import React from "react";

interface LogoProps {
  className?: string;
  height?: number | string;
  mode?: "light" | "dark" | "auto";
}

export default function Logo({ className = "", height = 40, mode = "auto" }: LogoProps) {
  // Adapt colors based on dark mode class or explicit overrides
  const darkTextFill =
    mode === "dark"
      ? "fill-white"
      : mode === "light"
      ? "fill-[#0B1220]"
      : "fill-[#0B1220] dark:fill-white";
      
  const subTextFill =
    mode === "dark"
      ? "fill-slate-400"
      : mode === "light"
      ? "fill-slate-500"
      : "fill-slate-500 dark:fill-slate-400";
      
  const dividerStroke =
    mode === "dark"
      ? "stroke-white/20"
      : mode === "light"
      ? "stroke-slate-300"
      : "stroke-slate-300 dark:stroke-white/20";

  return (
    <svg
      viewBox="0 0 620 120"
      className={`${className} select-none`}
      style={{ height }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* MONOGRAM "HDS" */}
      <g>
        {/* Left 'H' Left Stem Top Blue Square */}
        <rect x="25" y="20" width="13" height="13" rx="1.5" className="fill-[#0066FF]" />
        
        {/* Left 'H' Left Stem Lower part */}
        <rect x="25" y="44" width="13" height="56" rx="2" className={darkTextFill} />
        
        {/* 'H' Crossbar */}
        <rect x="38" y="65" width="22" height="13" rx="1" className={darkTextFill} />
        
        {/* 'H' Right Stem */}
        <rect x="60" y="44" width="13" height="56" rx="2" className={darkTextFill} />
        
        {/* 'D' - Stylized bright blue loop connected to the right stem of H */}
        <path
          d="M 68 44 
             C 98 44, 108 58, 108 72
             C 108 86, 98 100, 68 100
             L 68 87
             C 88 87, 94 80, 94 72
             C 94 64, 88 57, 68 57
             Z"
          className="fill-[#0066FF]"
        />

        {/* 'S' - Blocky, modern, stylized S shape on the right */}
        <path
          d="M 114 44
             L 145 44
             L 145 56
             L 127 56
             C 123 56, 122 61, 122 65
             L 145 65
             L 145 100
             L 114 100
             L 114 88
             L 132 88
             C 136 88, 137 83, 137 78
             L 114 78
             Z"
          className={darkTextFill}
        />
      </g>

      {/* VERTICAL DIVIDER LINE */}
      <line x1="172" y1="20" x2="172" y2="100" strokeWidth="2" className={dividerStroke} />

      {/* BRAND NAME TEXT */}
      <g>
        {/* "Harsh" in bold sans-serif */}
        <text
          x="192"
          y="65"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
          fontWeight="700"
          fontSize="42"
          letterSpacing="-1.5px"
          className={darkTextFill}
        >
          Harsh
        </text>

        {/* "Digital" in bold, always blue */}
        <text
          x="308"
          y="65"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
          fontWeight="700"
          fontSize="42"
          letterSpacing="-1.5px"
          className="fill-[#0066FF]"
        >
          Digital
        </text>

        {/* "Studios" in lighter/regular, dark/white */}
        <text
          x="445"
          y="65"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
          fontWeight="400"
          fontSize="42"
          letterSpacing="-1.5px"
          className={darkTextFill}
        >
          Studios
        </text>

        {/* Sub-headline: "DIGITAL MARKETING • BRANDING • GROWTH" */}
        <text
          x="195"
          y="89"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
          fontWeight="600"
          fontSize="11.5"
          letterSpacing="4.2px"
          className={subTextFill}
        >
          DIGITAL MARKETING • BRANDING • GROWTH
        </text>
      </g>
    </svg>
  );
}

export function LogoIcon({ className = "", height = 32, mode = "auto" }: LogoProps) {
  const darkTextFill =
    mode === "dark"
      ? "fill-white"
      : mode === "light"
      ? "fill-[#0B1220]"
      : "fill-[#0B1220] dark:fill-white";

  return (
    <svg
      viewBox="0 0 155 120"
      className={`${className} select-none`}
      style={{ height }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* MONOGRAM ONLY */}
      <g>
        {/* Left 'H' Left Stem Top Blue Square */}
        <rect x="15" y="20" width="13" height="13" rx="1.5" className="fill-[#0066FF]" />
        
        {/* Left 'H' Left Stem Lower part */}
        <rect x="15" y="44" width="13" height="56" rx="2" className={darkTextFill} />
        
        {/* 'H' Crossbar */}
        <rect x="28" y="65" width="22" height="13" rx="1" className={darkTextFill} />
        
        {/* 'H' Right Stem */}
        <rect x="50" y="44" width="13" height="56" rx="2" className={darkTextFill} />
        
        {/* 'D' - Stylized blue loop */}
        <path
          d="M 58 44 
             C 88 44, 98 58, 98 72
             C 98 86, 88 100, 58 100
             L 58 87
             C 78 87, 84 80, 84 72
             C 84 64, 78 57, 58 57
             Z"
          className="fill-[#0066FF]"
        />

        {/* 'S' - Blocky, modern, stylized S shape */}
        <path
          d="M 104 44
             L 135 44
             L 135 56
             L 117 56
             C 113 56, 112 61, 112 65
             L 135 65
             L 135 100
             L 104 100
             L 104 88
             L 122 88
             C 126 88, 127 83, 127 78
             L 104 78
             Z"
          className={darkTextFill}
        />
      </g>
    </svg>
  );
}
