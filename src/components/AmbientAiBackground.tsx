"use client";

import React from "react";
import { motion } from "framer-motion";

interface NeuralStream {
  d: string;
  stroke: string;
  dot: string;
  r: number;
  dur: string;
  begin: string;
  dashed?: boolean;
  strokeWidth?: number;
}

const NEURAL_STREAMS: NeuralStream[] = [
  // Sweeping upper-band neural curve framing Hero
  {
    d: "M -40 165 Q 240 95 490 155 T 980 120 T 1490 180",
    stroke: "rgba(195, 10, 15, 0.16)",
    dot: "#C30A0F",
    r: 3.2,
    dur: "11s",
    begin: "0s",
  },
  {
    d: "M 1490 250 Q 1120 190 760 265 T -40 215",
    stroke: "rgba(17, 24, 39, 0.11)",
    dot: "#111827",
    r: 2.6,
    dur: "13.5s",
    begin: "1.8s",
    dashed: true,
  },
  // Left gutter isometric AI PCB bus
  {
    d: "M 48 -20 L 48 190 L 118 250 L 118 460 L 66 515 L 66 760 L 124 820 L 124 940",
    stroke: "rgba(195, 10, 15, 0.18)",
    dot: "#C30A0F",
    r: 3.0,
    dur: "10s",
    begin: "0.4s",
  },
  {
    d: "M 142 -20 L 142 150 L 92 205 L 92 385 L 152 445 L 152 680 L 96 740 L 96 940",
    stroke: "rgba(17, 24, 39, 0.12)",
    dot: "#111827",
    r: 2.4,
    dur: "12s",
    begin: "3.2s",
    dashed: true,
  },
  // Right gutter isometric AI PCB bus
  {
    d: "M 1388 940 L 1388 730 L 1320 670 L 1320 450 L 1372 395 L 1372 175 L 1316 120 L 1316 -20",
    stroke: "rgba(195, 10, 15, 0.18)",
    dot: "#C30A0F",
    r: 3.0,
    dur: "10.5s",
    begin: "1.1s",
  },
  {
    d: "M 1296 940 L 1296 785 L 1352 725 L 1352 530 L 1292 470 L 1292 250 L 1350 190 L 1350 -20",
    stroke: "rgba(17, 24, 39, 0.12)",
    dot: "#111827",
    r: 2.4,
    dur: "12.5s",
    begin: "4.5s",
    dashed: true,
  },
  // Mid & lower cross-viewport intelligence conduits
  {
    d: "M -40 505 C 290 435, 590 565, 920 485 S 1290 520, 1490 455",
    stroke: "rgba(17, 24, 39, 0.1)",
    dot: "#111827",
    r: 2.7,
    dur: "14s",
    begin: "2.2s",
  },
  {
    d: "M 1490 725 C 1150 795, 810 665, 470 745 S 160 700, -40 775",
    stroke: "rgba(195, 10, 15, 0.15)",
    dot: "#C30A0F",
    r: 3.0,
    dur: "12.8s",
    begin: "0.9s",
  },
  // Diagonal neural bridge arcs connecting side hubs
  {
    d: "M 118 250 Q 430 330 720 390 T 1320 450",
    stroke: "rgba(195, 10, 15, 0.1)",
    dot: "#C30A0F",
    r: 2.4,
    dur: "9.5s",
    begin: "3.6s",
    dashed: true,
  },
  {
    d: "M 124 680 Q 460 610 740 565 T 1320 670",
    stroke: "rgba(17, 24, 39, 0.08)",
    dot: "#111827",
    r: 2.2,
    dur: "11.2s",
    begin: "5.1s",
    dashed: true,
  },
];

interface IsometricCubeNode {
  x: number;
  y: number;
  scale?: number;
  floatDelay: number;
  redCore?: boolean;
}

const ISOMETRIC_NODES: IsometricCubeNode[] = [
  { x: 118, y: 250, scale: 1.0, floatDelay: 0, redCore: true },
  { x: 1316, y: 120, scale: 0.92, floatDelay: 1.2, redCore: true },
  { x: 66, y: 515, scale: 0.85, floatDelay: 2.1, redCore: false },
  { x: 1320, y: 450, scale: 1.05, floatDelay: 0.7, redCore: true },
  { x: 124, y: 820, scale: 0.9, floatDelay: 1.7, redCore: true },
  { x: 1320, y: 670, scale: 0.88, floatDelay: 2.6, redCore: false },
];

export const AmbientAiBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-white"
      aria-hidden="true"
    >
      {/* Layer 1: Subtle Architectural Blueprint Grid */}
      <div
        className="absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17,24,39,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(17,24,39,0.035) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 92% 88% at 50% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 88% at 50% 45%, black 35%, transparent 100%)",
        }}
      />

      {/* Layer 2: Soft Drifting Atmospheric AI Glows (Framing Gutters) */}
      <motion.div
        animate={{
          x: ["-4%", "6%", "-4%"],
          y: ["-3%", "5%", "-3%"],
          scale: [1, 1.12, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -right-20 w-[520px] h-[420px] rounded-full bg-[#C30A0F]/[0.05] blur-[120px]"
      />
      <motion.div
        animate={{
          x: ["4%", "-6%", "4%"],
          y: ["4%", "-5%", "4%"],
          scale: [1.08, 0.96, 1.08],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-80px] -left-24 w-[540px] h-[420px] rounded-full bg-[#111827]/[0.04] blur-[120px]"
      />

      {/* Layer 3: Full-Screen Isometric AI Neural Topology & Live Data Packets */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <filter id="aiRedGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Slowly Rotating Precision Gyroscope / Tensor Rings (Upper Right & Lower Left) */}
        <g transform="translate(1316, 185)" opacity="0.55">
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 0 0"
              to="360 0 0"
              dur="48s"
              repeatCount="indefinite"
            />
            <circle
              r="76"
              fill="none"
              stroke="rgba(17, 24, 39, 0.11)"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
          </g>
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="360 0 0"
              to="0 0 0"
              dur="32s"
              repeatCount="indefinite"
            />
            <circle
              r="52"
              fill="none"
              stroke="rgba(195, 10, 15, 0.16)"
              strokeWidth="1.2"
              strokeDasharray="18 10 4 10"
            />
          </g>
        </g>

        <g transform="translate(116, 650)" opacity="0.5">
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 0 0"
              to="-360 0 0"
              dur="54s"
              repeatCount="indefinite"
            />
            <circle
              r="84"
              fill="none"
              stroke="rgba(195, 10, 15, 0.12)"
              strokeWidth="1"
              strokeDasharray="10 10"
            />
          </g>
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 0 0"
              to="360 0 0"
              dur="36s"
              repeatCount="indefinite"
            />
            <circle
              r="58"
              fill="none"
              stroke="rgba(17, 24, 39, 0.11)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </g>
        </g>

        {/* Flowing Neural Pathways + Traveling Signal Packets */}
        {NEURAL_STREAMS.map((stream, idx) => (
          <g key={idx}>
            <path
              d={stream.d}
              fill="none"
              stroke={stream.stroke}
              strokeWidth={stream.strokeWidth ?? 1.2}
              strokeDasharray={stream.dashed ? "4 5" : undefined}
            />
            {/* Soft Glow Halo Packet */}
            <circle r={stream.r + 3.2} fill={stream.dot} opacity="0.16">
              <animateMotion
                dur={stream.dur}
                begin={stream.begin}
                repeatCount="indefinite"
                path={stream.d}
              />
            </circle>
            {/* Primary Signal Packet */}
            <circle
              r={stream.r}
              fill={stream.dot}
              opacity="0.82"
              filter={stream.dot === "#C30A0F" ? "url(#aiRedGlow)" : undefined}
            >
              <animateMotion
                dur={stream.dur}
                begin={stream.begin}
                repeatCount="indefinite"
                path={stream.d}
              />
            </circle>
          </g>
        ))}

        {/* Isometric Frosted & Matte-Black AI Relay Cubes at Circuit Junctions */}
        {ISOMETRIC_NODES.map((node, idx) => {
          const s = node.scale ?? 1;
          return (
            <g
              key={idx}
              transform={`translate(${node.x}, ${node.y}) scale(${s})`}
            >
              <g>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="0,-4;0,4;0,-4"
                  dur={`${5.2 + idx * 0.6}s`}
                  begin={`${node.floatDelay}s`}
                  repeatCount="indefinite"
                />
                {/* Isometric Cube Top Face (Frosted White/Light) */}
                <polygon
                  points="0,-16 15,-8 0,0 -15,-8"
                  fill="rgba(255, 255, 255, 0.85)"
                  stroke="rgba(17, 24, 39, 0.28)"
                  strokeWidth="1"
                />
                {/* Isometric Cube Left Face (Matte Black) */}
                <polygon
                  points="-15,-8 0,0 0,16 -15,8"
                  fill="rgba(17, 24, 39, 0.86)"
                  stroke="rgba(17, 24, 39, 0.45)"
                  strokeWidth="0.9"
                />
                {/* Isometric Cube Right Face (Dark Charcoal) */}
                <polygon
                  points="15,-8 0,0 0,16 15,8"
                  fill="rgba(31, 41, 55, 0.72)"
                  stroke="rgba(17, 24, 39, 0.35)"
                  strokeWidth="0.9"
                />
                {/* Pulsing Crimson / Obsidian Core Beacon */}
                <circle
                  cx="0"
                  cy="-8"
                  r="3"
                  fill={node.redCore ? "#C30A0F" : "#111827"}
                >
                  <animate
                    attributeName="opacity"
                    values="0.35;0.95;0.35"
                    dur="2.8s"
                    begin={`${node.floatDelay}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                {node.redCore && (
                  <circle
                    cx="0"
                    cy="-8"
                    r="6"
                    fill="none"
                    stroke="#C30A0F"
                    strokeWidth="0.9"
                  >
                    <animate
                      attributeName="r"
                      values="3;10;3"
                      dur="2.8s"
                      begin={`${node.floatDelay}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.65;0;0.65"
                      dur="2.8s"
                      begin={`${node.floatDelay}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
