"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, ShieldCheck, Zap, Activity } from "lucide-react";

export const RoboticsGraphic: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative w-full max-w-[560px] aspect-square mx-auto flex items-center justify-center select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Ambient Radial Glow Gradients */}
      <div className="absolute inset-0 bg-gradient-to-tr from-paleMint/80 via-lightGreen/50 to-transparent rounded-full filter blur-3xl opacity-70 animate-pulse-subtle" />
      <div className="absolute w-72 h-72 rounded-full bg-mint/30 filter blur-2xl top-12 right-6" />

      {/* Outer Concentric Technical Circuit Rings */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="250"
          cy="250"
          r="230"
          stroke="#B7E8CE"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          className="opacity-40"
        />
        <circle
          cx="250"
          cy="250"
          r="195"
          stroke="#219B65"
          strokeWidth="1"
          strokeDasharray="16 12"
          className="opacity-30"
        />
        <circle
          cx="250"
          cy="250"
          r="150"
          stroke="#35B979"
          strokeWidth="1"
          className="opacity-20"
        />

        {/* Diagonal Circuit Lines & Nodes */}
        <path
          d="M 50 140 L 140 140 L 180 180"
          stroke="#219B65"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="opacity-40"
        />
        <circle cx="50" cy="140" r="3" fill="#219B65" />
        <circle cx="180" cy="180" r="4" fill="#35B979" />

        <path
          d="M 450 160 L 370 160 L 330 200"
          stroke="#219B65"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="opacity-40"
        />
        <circle cx="450" cy="160" r="3" fill="#219B65" />
        <circle cx="330" cy="200" r="4" fill="#35B979" />

        <path
          d="M 70 380 L 150 380 L 190 340"
          stroke="#35B979"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="opacity-40"
        />
        <circle cx="70" cy="380" r="3.5" fill="#35B979" />

        <path
          d="M 430 370 L 350 370 L 310 330"
          stroke="#219B65"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="opacity-40"
        />
        <circle cx="430" cy="370" r="3.5" fill="#219B65" />
      </svg>

      {/* Central Engineering Humanoid Robotic Cranium & Neural Core */}
      <motion.div
        animate={{
          y: isHovered ? -8 : [0, -6, 0],
          rotate: isHovered ? 1 : 0,
        }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 0.3 },
        }}
        className="relative z-10 w-[380px] h-[380px] flex items-center justify-center"
      >
        <svg
          viewBox="0 0 360 360"
          className="w-full h-full drop-shadow-xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Metallic Chassis Gradients */}
          <defs>
            <linearGradient id="metalPlate" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="40%" stopColor="#F2F9F4" />
              <stop offset="70%" stopColor="#E5F5EC" />
              <stop offset="100%" stopColor="#D4EDE0" />
            </linearGradient>

            <linearGradient id="darkMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#103D2B" />
              <stop offset="50%" stopColor="#145C3D" />
              <stop offset="100%" stopColor="#0B2B1E" />
            </linearGradient>

            <linearGradient id="sensorEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#35B979" />
              <stop offset="100%" stopColor="#219B65" />
            </linearGradient>

            <linearGradient id="neonGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B7E8CE" />
              <stop offset="100%" stopColor="#35B979" />
            </linearGradient>

            <filter id="emeraldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Cranial Outer Hull (Sophisticated Engineered Head Contour) */}
          <path
            d="M 180 50 C 240 50 280 85 285 145 C 290 205 265 250 230 280 C 205 300 180 310 180 310 C 180 310 155 300 130 280 C 95 250 70 205 75 145 C 80 85 120 50 180 50 Z"
            fill="url(#metalPlate)"
            stroke="#B7E8CE"
            strokeWidth="2.5"
          />

          {/* Segmented Forehead Armor Plates */}
          <path
            d="M 130 75 C 160 65 200 65 230 75 L 225 110 C 195 102 165 102 135 110 Z"
            fill="#FFFFFF"
            stroke="#219B65"
            strokeWidth="1.2"
            opacity="0.9"
          />

          {/* Center Neural Processor Core */}
          <polygon
            points="180,82 195,95 180,108 165,95"
            fill="url(#sensorEmerald)"
            filter="url(#emeraldGlow)"
          />

          {/* Left Temporal Armor & Circuit Nodes */}
          <path
            d="M 85 130 L 125 130 L 130 165 L 82 160 Z"
            fill="#F6F8F6"
            stroke="#B7E8CE"
            strokeWidth="1.5"
          />
          <circle cx="105" cy="145" r="3" fill="#219B65" />
          <line x1="105" y1="145" x2="125" y2="145" stroke="#35B979" strokeWidth="1.5" />

          {/* Right Temporal Armor & Circuit Nodes */}
          <path
            d="M 275 130 L 235 130 L 230 165 L 278 160 Z"
            fill="#F6F8F6"
            stroke="#B7E8CE"
            strokeWidth="1.5"
          />
          <circle cx="255" cy="145" r="3" fill="#219B65" />
          <line x1="255" y1="145" x2="235" y2="145" stroke="#35B979" strokeWidth="1.5" />

          {/* Ocular Visor Band (Dark Metallic with Emerald Sensor Line) */}
          <path
            d="M 105 170 C 145 160 215 160 255 170 L 250 198 C 215 190 145 190 110 198 Z"
            fill="url(#darkMetal)"
            stroke="#103D2B"
            strokeWidth="2"
          />

          {/* Dual Emerald Optical Sensors (Eyes / LiDAR Lenses) */}
          <ellipse
            cx="145"
            cy="183"
            rx="16"
            ry="7"
            fill="#35B979"
            filter="url(#emeraldGlow)"
          />
          <ellipse cx="145" cy="183" rx="7" ry="4" fill="#FFFFFF" />

          <ellipse
            cx="215"
            cy="183"
            rx="16"
            ry="7"
            fill="#35B979"
            filter="url(#emeraldGlow)"
          />
          <ellipse cx="215" cy="183" rx="7" ry="4" fill="#FFFFFF" />

          {/* High-Tech Connecting Laser Bridge between eyes */}
          <line
            x1="162"
            y1="183"
            x2="198"
            y2="183"
            stroke="#B7E8CE"
            strokeWidth="1.5"
            strokeDasharray="2 3"
          />

          {/* Nasal Ridge & Sensor Matrix */}
          <path
            d="M 175 185 L 185 185 L 188 220 L 172 220 Z"
            fill="#FFFFFF"
            stroke="#B7E8CE"
            strokeWidth="1.2"
          />
          <circle cx="180" cy="205" r="2" fill="#219B65" />

          {/* Mandibular / Jaw Mechanics (Sleek Geometric Plates) */}
          <path
            d="M 125 235 L 160 235 L 165 270 L 135 260 Z"
            fill="#FFFFFF"
            stroke="#B7E8CE"
            strokeWidth="1.2"
          />
          <path
            d="M 235 235 L 200 235 L 195 270 L 225 260 Z"
            fill="#FFFFFF"
            stroke="#B7E8CE"
            strokeWidth="1.2"
          />

          {/* Chin Node / Telemetry Port */}
          <polygon
            points="170,278 190,278 185,296 175,296"
            fill="url(#darkMetal)"
            stroke="#35B979"
            strokeWidth="1.2"
          />
          <circle cx="180" cy="286" r="2" fill="#35B979" />

          {/* Lateral Mechanical Ear Servos */}
          <circle cx="70" cy="165" r="14" fill="url(#metalPlate)" stroke="#219B65" strokeWidth="2" />
          <circle cx="70" cy="165" r="7" fill="url(#darkMetal)" />
          <circle cx="70" cy="165" r="3" fill="#35B979" />

          <circle cx="290" cy="165" r="14" fill="url(#metalPlate)" stroke="#219B65" strokeWidth="2" />
          <circle cx="290" cy="165" r="7" fill="url(#darkMetal)" />
          <circle cx="290" cy="165" r="3" fill="#35B979" />

          {/* Neck Cervical Actuator Columns */}
          <line x1="155" y1="310" x2="155" y2="340" stroke="#103D2B" strokeWidth="6" strokeLinecap="round" />
          <line x1="180" y1="312" x2="180" y2="345" stroke="#145C3D" strokeWidth="8" strokeLinecap="round" />
          <line x1="205" y1="310" x2="205" y2="340" stroke="#103D2B" strokeWidth="6" strokeLinecap="round" />

          <path
            d="M 130 338 C 160 350 200 350 230 338"
            stroke="#219B65"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Floating Enterprise Telemetry Pill 1: Top Right */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-6 right-2 sm:-right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-card border border-mint/70 flex items-center gap-2.5 z-20"
      >
        <div className="w-7 h-7 rounded-lg bg-paleMint flex items-center justify-center text-primaryGreen">
          <Cpu className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-bodyText-muted">
            Neural Latency
          </div>
          <div className="text-xs font-bold text-forest flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-brightEmerald animate-ping" />
            <span>&lt; 3.8ms Active</span>
          </div>
        </div>
      </motion.div>

      {/* Floating Enterprise Telemetry Pill 2: Bottom Left */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-8 left-2 sm:-left-6 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-card border border-mint/70 flex items-center gap-2.5 z-20"
      >
        <div className="w-7 h-7 rounded-lg bg-paleMint flex items-center justify-center text-primaryGreen">
          <Activity className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-bodyText-muted">
            Multi-Agent Swarm
          </div>
          <div className="text-xs font-bold text-forest">
            100% Deterministic Sync
          </div>
        </div>
      </motion.div>

      {/* Floating Enterprise Telemetry Pill 3: Bottom Right */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden sm:flex absolute bottom-2 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-card border border-mint/50 items-center gap-2 z-20"
      >
        <ShieldCheck className="w-3.5 h-3.5 text-primaryGreen" />
        <span className="text-[11px] font-semibold text-forest">
          Enterprise SOC2 / HIPAA Ready
        </span>
      </motion.div>
    </div>
  );
};
