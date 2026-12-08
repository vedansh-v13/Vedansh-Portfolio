import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface DesignKnotLayerProps {
  /** Scroll-driven progress from 0 (State 1: Initial tangled form) to 1 (State 3: Resolved organised form) */
  progress: MotionValue<number>;
  /** Optional entrance opacity MotionValue from the hero initial reveal choreography */
  entranceOpacity?: MotionValue<number>;
  /** Optional entrance Y translation MotionValue from the hero initial reveal choreography */
  entranceY?: MotionValue<number>;
  /** Respect prefers-reduced-motion by rendering a static resolved state */
  reducedMotion?: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// Original Design Knot Path Coordinates (State 1) -> Untangling (State 2) -> Resolved (State 3)
// All paths preserve the exact original SVG control points at progress = 0.
// ─────────────────────────────────────────────────────────────────────────────

// Dominant Path A (M + 5 Cubic Bezier segments = 32 numbers)
// State 1 (Original tangled loop):
const PATH_A_START = [
  140, 210,
  270, 180, 360, 310, 470, 310,
  580, 310, 680, 190, 660, 290,
  640, 390, 470, 420, 430, 320,
  390, 220, 550, 230, 630, 340,
  700, 430, 760, 380, 860, 330,
];

// State 2 (Mid-scroll: central figure-eight loop opening & pulling apart):
const PATH_A_MID = [
  105, 246,
  232, 224, 335, 296, 442, 292,
  536, 288, 608, 228, 610, 282,
  612, 336, 512, 348, 502, 298,
  492, 248, 595, 256, 672, 308,
  738, 350, 800, 322, 895, 296,
];

// State 3 (Resolved: calm, continuous organised horizontal flow across the bridge):
const PATH_A_END = [
  80, 282,
  205, 272, 315, 287, 425, 282,
  500, 278, 545, 278, 585, 282,
  625, 286, 670, 286, 725, 282,
  780, 278, 830, 284, 880, 282,
  902, 281, 912, 282, 920, 282,
];

// Dominant Counter-Curve B (M + 3 Cubic Bezier segments = 20 numbers)
// State 1 (Original steep counter-arch):
const PATH_B_START = [
  220, 410,
  300, 390, 320, 160, 440, 160,
  560, 160, 580, 270, 520, 370,
  460, 470, 620, 450, 760, 260,
];

// State 2 (Mid-scroll: counter-arch lowers & separates into wide curve):
const PATH_B_MID = [
  172, 362,
  272, 352, 334, 222, 455, 226,
  568, 230, 595, 286, 585, 338,
  575, 388, 686, 376, 818, 284,
];

// State 3 (Resolved: calm companion horizon line beneath Ribbon A):
const PATH_B_END = [
  130, 308,
  255, 315, 362, 301, 485, 308,
  585, 313, 648, 303, 730, 308,
  792, 311, 838, 307, 870, 308,
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function interpolateCoords(start: number[], mid: number[], end: number[], p: number): number[] {
  const clamped = Math.max(0, Math.min(1, p));
  if (clamped <= 0.5) {
    const t = clamped * 2;
    return start.map((v, i) => lerp(v, mid[i], t));
  } else {
    const t = (clamped - 0.5) * 2;
    return mid.map((v, i) => lerp(v, end[i], t));
  }
}

function buildCubicPath(coords: number[]): string {
  let d = `M ${coords[0].toFixed(1)} ${coords[1].toFixed(1)}`;
  for (let i = 2; i < coords.length; i += 6) {
    d += ` C ${coords[i].toFixed(1)} ${coords[i + 1].toFixed(1)}, ${coords[i + 2].toFixed(1)} ${coords[i + 3].toFixed(1)}, ${coords[i + 4].toFixed(1)} ${coords[i + 5].toFixed(1)}`;
  }
  return d;
}

const STATIC_RESOLVED_PATH_A = buildCubicPath(PATH_A_END);
const STATIC_RESOLVED_PATH_B = buildCubicPath(PATH_B_END);

export default function DesignKnotLayer({
  progress,
  entranceOpacity,
  entranceY,
  reducedMotion = false,
}: DesignKnotLayerProps) {
  // ───────────────────────────────────────────────────────────────────────────
  // Dynamic SVG Path Uncoiling (State 1 -> State 2 -> State 3)
  // ───────────────────────────────────────────────────────────────────────────
  const pathAD = useTransform(progress, (p) =>
    buildCubicPath(interpolateCoords(PATH_A_START, PATH_A_MID, PATH_A_END, p))
  );
  const pathBD = useTransform(progress, (p) =>
    buildCubicPath(interpolateCoords(PATH_B_START, PATH_B_MID, PATH_B_END, p))
  );

  // ───────────────────────────────────────────────────────────────────────────
  // Spatial Separation & Rotational Tension (reusing original DesignKnot choreography)
  // As the visitor scrolls, ribbons pull apart with counter-rotation tension in State 2,
  // then settle smoothly into an organised horizontal bridge in State 3.
  // ───────────────────────────────────────────────────────────────────────────
  const pathAX = useTransform(progress, [0.0, 0.38, 0.75, 1.0], [0, -44, -20, 0]);
  const pathAY = useTransform(progress, [0.0, 0.38, 1.0], [0, 11, 0]);
  const pathAScale = useTransform(progress, [0.0, 0.4, 1.0], [1, 1.04, 1.01]);
  const pathARotate = useTransform(progress, [0.0, 0.38, 0.75, 1.0], [0, -3.5, -1.1, 0]);
  const pathAOpacity = useTransform(progress, [0.0, 0.5, 1.0], [1, 0.92, 0.8]);

  const pathBX = useTransform(progress, [0.0, 0.38, 0.75, 1.0], [0, 44, 20, 0]);
  const pathBY = useTransform(progress, [0.0, 0.38, 1.0], [0, -11, 0]);
  const pathBScale = useTransform(progress, [0.0, 0.4, 1.0], [1, 1.04, 1.01]);
  const pathBRotate = useTransform(progress, [0.0, 0.38, 0.75, 1.0], [0, 3.5, 1.1, 0]);
  const pathBOpacity = useTransform(progress, [0.0, 0.5, 1.0], [1, 0.88, 0.68]);

  // Translucent loop pocket wash dissolves as the central knot loop opens up
  const pocketOpacity = useTransform(progress, [0.0, 0.42], [1, 0]);

  // Focal intersection nodes travel with the crossings and dissolve as the knot resolves into pure lines
  const node1Cx = useTransform(progress, [0.0, 0.5, 1.0], [288, 272, 260]);
  const node1Cy = useTransform(progress, [0.0, 0.5, 1.0], [255, 268, 279]);
  const node2Cx = useTransform(progress, [0.0, 0.5, 1.0], [540, 520, 500]);
  const node2Cy = useTransform(progress, [0.0, 0.5, 1.0], [335, 308, 280]);
  const node3Cx = useTransform(progress, [0.0, 0.5, 1.0], [682, 710, 730]);
  const node3Cy = useTransform(progress, [0.0, 0.5, 1.0], [338, 322, 308]);
  const nodesOpacity = useTransform(progress, [0.0, 0.45, 0.8], [0.95, 0.5, 0]);

  // Secondary supporting paths (dashed trajectory C & internal decision loop D)
  // Reusing original DesignKnotLayer behaviour: fade out and expand in first part of untangling
  const secondaryScale = useTransform(progress, [0.0, 0.45], [1, 1.08]);
  const secondaryOpacity = useTransform(progress, [0.0, 0.42], [1, 0]);

  // ───────────────────────────────────────────────────────────────────────────
  // Reduced-Motion Fallback: Static Resolved State (State 3)
  // ───────────────────────────────────────────────────────────────────────────
  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="relative w-full z-20 pointer-events-none select-none overflow-hidden flex items-center justify-center px-4 sm:px-8"
      >
        <div className="relative w-full max-w-[1220px] h-[220px] sm:h-[260px] md:h-[300px] flex items-center justify-center">
          <svg
            className="w-full h-full"
            viewBox="55 145 890 305"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="blush-grad-dominant" x1="10%" y1="15%" x2="90%" y2="85%">
                <stop offset="0%" stopColor="#AAA7AE" stopOpacity="0.2" />
                <stop offset="35%" stopColor="#E7D0C8" stopOpacity="0.85" />
                <stop offset="70%" stopColor="#E7D0C8" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#AAA7AE" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Resolved Primary Ribbon A */}
            <path
              d={STATIC_RESOLVED_PATH_A}
              stroke="url(#blush-grad-dominant)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Resolved Companion Curve B */}
            <path
              d={STATIC_RESOLVED_PATH_B}
              stroke="#E7D0C8"
              strokeWidth="1.6"
              strokeOpacity="0.68"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        opacity: entranceOpacity,
        y: entranceY,
      }}
      className="relative w-full z-20 pointer-events-none select-none overflow-hidden flex items-center justify-center px-2 sm:px-6 md:px-10"
    >
      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* THE DESIGN KNOT: Enlarged (+24%), Centered Scroll-Driven Bridge     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="relative w-full max-w-[1240px] h-[300px] sm:h-[340px] md:h-[390px] lg:h-[360px] xl:h-[368px] flex items-center justify-center scale-[1.28] sm:scale-[1.12] md:scale-100 origin-center">
        
        {/* Layer 1: Dominant Ribbon A (Primary Flow with Organic Inflection -> Resolved Horizon) */}
        <motion.div
          style={{
            x: pathAX,
            y: pathAY,
            scale: pathAScale,
            rotate: pathARotate,
            opacity: pathAOpacity,
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg
            className="w-full h-full"
            viewBox="55 145 890 305"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="blush-grad-dominant" x1="10%" y1="15%" x2="90%" y2="85%">
                <stop offset="0%" stopColor="#AAA7AE" stopOpacity="0.2" />
                <stop offset="35%" stopColor="#E7D0C8" stopOpacity="0.85" />
                <stop offset="70%" stopColor="#E7D0C8" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#AAA7AE" stopOpacity="0.2" />
              </linearGradient>

              <linearGradient id="knot-soft-fill" x1="30%" y1="20%" x2="70%" y2="80%">
                <stop offset="0%" stopColor="#E7D0C8" stopOpacity="0.045" />
                <stop offset="100%" stopColor="#AAA7AE" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Subtle translucent wash in the loop pocket for tactile depth */}
            <motion.path
              d="M 470 310 C 580 310, 680 190, 660 290 C 640 390, 470 420, 430 320 Z"
              fill="url(#knot-soft-fill)"
              style={{ opacity: pocketOpacity }}
            />

            {/* Dominant Path A: Heavy, continuous fluid ribbon uncoiling with scroll */}
            <motion.path
              d={pathAD}
              stroke="url(#blush-grad-dominant)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Focal intersection nodes on left and center crossings */}
            <motion.circle
              cx={node1Cx}
              cy={node1Cy}
              r="2.5"
              fill="#E7D0C8"
              style={{ opacity: nodesOpacity }}
            />
            <motion.circle
              cx={node2Cx}
              cy={node2Cy}
              r="2.8"
              fill="#E7D0C8"
              style={{ opacity: nodesOpacity }}
            />
          </svg>
        </motion.div>

        {/* Layer 2: Dominant Counter-Curve B (Asymmetric Cross-Tension -> Companion Curve) */}
        <motion.div
          style={{
            x: pathBX,
            y: pathBY,
            scale: pathBScale,
            rotate: pathBRotate,
            opacity: pathBOpacity,
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg
            className="w-full h-full"
            viewBox="55 145 890 305"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Dominant Path B: Steep arch entering lower-left, cresting high, settling into parallel flow */}
            <motion.path
              d={pathBD}
              stroke="#E7D0C8"
              strokeWidth="1.6"
              strokeOpacity="0.75"
              strokeLinecap="round"
            />

            {/* Right exit crossing node */}
            <motion.circle
              cx={node3Cx}
              cy={node3Cy}
              r="2.2"
              fill="#AAA7AE"
              style={{ opacity: nodesOpacity }}
            />
          </svg>
        </motion.div>

        {/* Layer 3: Secondary Supporting Paths (Dashed Trajectory & Internal Loop) */}
        <motion.div
          style={{
            scale: secondaryScale,
            opacity: secondaryOpacity,
          }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <svg
            className="w-full h-full"
            viewBox="55 145 890 305"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Secondary Path C: Oblique dashed trajectory cutting across negative space */}
            <path
              d="M 180 320 C 320 340, 440 230, 570 220 C 700 210, 750 360, 820 410"
              stroke="#AAA7AE"
              strokeWidth="1.1"
              strokeDasharray="4 6"
              strokeOpacity="0.45"
            />

            {/* Secondary Path D: Compact internal decision loop */}
            <path
              d="M 380 290 C 430 250, 500 280, 510 340 C 520 390, 460 380, 440 350"
              stroke="#E7D0C8"
              strokeWidth="1.1"
              strokeOpacity="0.5"
            />
          </svg>
        </motion.div>

      </div>
    </motion.div>
  );
}
