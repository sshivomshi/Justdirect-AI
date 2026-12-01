"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export const IntelligentAiHeart: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Canvas for:
  // 1. Billowing green smoke puffing out of the top throttles/pipes
  // 2. Luminous energy particles streaming along orbital and vascular circuits
  // 3. Ethereal ambient light waves
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const width = (canvas.width = 600);
    const height = (canvas.height = 600);

    // Throttle nozzle positions at the top of the heart (relative to 600x600 canvas)
    // Left nozzle: (290, 150), Center nozzle: (320, 135), Right nozzle: (350, 145)
    const throttleNozzles = [
      { x: 290, y: 155, baseAngle: -Math.PI / 2 - 0.2 },
      { x: 320, y: 140, baseAngle: -Math.PI / 2 },
      { x: 355, y: 148, baseAngle: -Math.PI / 2 + 0.25 },
    ];

    // Smoke particle interface
    interface SmokeParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      maxSize: number;
      alpha: number;
      maxAlpha: number;
      rotation: number;
      rotationSpeed: number;
      life: number;
      maxLife: number;
    }

    const smokeParticles: SmokeParticle[] = [];

    // General floating luminous energy particles
    interface EnergyParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
      life: number;
      maxLife: number;
      orbitAngle: number;
      orbitRadius: number;
      orbitSpeed: number;
    }

    const energyParticles: EnergyParticle[] = [];
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 90 + Math.random() * 150;
      energyParticles.push({
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.2 - Math.random() * 0.3,
        size: Math.random() * 2.5 + 0.8,
        alpha: Math.random() * 0.7 + 0.2,
        color: Math.random() > 0.4 ? "#35B979" : "#B7E8CE",
        life: 0,
        maxLife: 200 + Math.random() * 100,
        orbitAngle: angle,
        orbitRadius: radius,
        orbitSpeed: (Math.random() * 0.003 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
      });
    }

    let time = 0;
    let frameCount = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.016;
      frameCount++;

      // 1. EMIT SMOKE FROM THE THROTTLES / PIPES
      // Every 2-3 frames, spawn smoke particles from each throttle nozzle
      if (frameCount % 3 === 0) {
        throttleNozzles.forEach((nozzle) => {
          const spread = (Math.random() - 0.5) * 0.4;
          const speed = 0.8 + Math.random() * 0.9;
          const angle = nozzle.baseAngle + spread;
          smokeParticles.push({
            x: nozzle.x + (Math.random() - 0.5) * 8,
            y: nozzle.y + (Math.random() - 0.5) * 4,
            vx: Math.cos(angle) * speed + (Math.random() - 0.3) * 0.3,
            vy: Math.sin(angle) * speed - 0.4, // rising upward
            size: 14 + Math.random() * 8,
            maxSize: 65 + Math.random() * 45,
            alpha: 0.02,
            maxAlpha: 0.18 + Math.random() * 0.12,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.018,
            life: 0,
            maxLife: 140 + Math.random() * 60,
          });
        });
      }

      // 2. UPDATE & DRAW SMOKE PARTICLES
      for (let i = smokeParticles.length - 1; i >= 0; i--) {
        const s = smokeParticles[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vx += (Math.random() - 0.48) * 0.02; // slight wind turbulence drifting right
        s.vy -= 0.005; // buoyancy
        s.rotation += s.rotationSpeed;

        // Growth curve
        const progress = s.life / s.maxLife;
        const currentSize = s.size + (s.maxSize - s.size) * Math.pow(progress, 0.7);

        // Alpha curve: fade in quickly, fade out gracefully
        let currentAlpha: number;
        if (progress < 0.2) {
          currentAlpha = s.maxAlpha * (progress / 0.2);
        } else {
          currentAlpha = s.maxAlpha * (1.0 - (progress - 0.2) / 0.8);
        }

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);

        // Soft radial smoke puff gradient
        const smokeGrad = ctx.createRadialGradient(
          0,
          0,
          currentSize * 0.1,
          0,
          0,
          currentSize
        );
        smokeGrad.addColorStop(0, `rgba(53, 185, 121, ${currentAlpha * 1.2})`);
        smokeGrad.addColorStop(0.4, `rgba(183, 232, 206, ${currentAlpha * 0.8})`);
        smokeGrad.addColorStop(0.8, `rgba(229, 245, 236, ${currentAlpha * 0.3})`);
        smokeGrad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = smokeGrad;
        ctx.beginPath();
        ctx.arc(0, 0, currentSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (s.life >= s.maxLife) {
          smokeParticles.splice(i, 1);
        }
      }

      // 3. DRAW LUMINOUS ENERGY PARTICLES (CIRCUITS & ORBITS)
      energyParticles.forEach((p) => {
        p.life += 1;
        p.orbitAngle += p.orbitSpeed;
        p.x = width / 2 + Math.cos(p.orbitAngle) * p.orbitRadius;
        p.y =
          height / 2 +
          Math.sin(p.orbitAngle) * (p.orbitRadius * 0.85) -
          Math.sin(time * 2 + p.life * 0.04) * 6;

        const currentAlpha =
          p.alpha * (0.6 + 0.4 * Math.sin(time * 3 + p.life * 0.05));

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, currentAlpha));
        ctx.shadowColor = "#35B979";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();

        if (p.life > p.maxLife) {
          p.life = 0;
          p.orbitAngle = Math.random() * Math.PI * 2;
          p.orbitRadius = 90 + Math.random() * 150;
        }
      });

      // 4. DRAW DELICATE AMBIENT MINT LIGHT CONTOUR
      const ambientGrad = ctx.createRadialGradient(
        width / 2 + 10,
        height / 2 + 15,
        30,
        width / 2 + 10,
        height / 2 + 15,
        240
      );
      ambientGrad.addColorStop(0, "rgba(53, 185, 121, 0.16)");
      ambientGrad.addColorStop(0.5, "rgba(183, 232, 206, 0.10)");
      ambientGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = ambientGrad;
      ctx.beginPath();
      ctx.arc(width / 2 + 10, height / 2 + 15, 240, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[580px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* Background Radial Light Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-paleMint/90 via-lightGreen/50 to-transparent rounded-full filter blur-3xl opacity-80 pointer-events-none" />

      {/* HTML5 Canvas: Throttle Smoke & Energy Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        width={600}
        height={600}
      />

      {/* 3D HOLOGRAPHIC HUD CONCENTRIC RINGS (Clean, Delicate, No Clunky Boxes) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        {/* Outer Ring 1: Clockwise rotation */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute w-[460px] h-[460px] rounded-full border border-mint/45 border-dashed"
        />

        {/* Outer Ring 2: Counter-Clockwise rotation with fine degree ticks */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute w-[410px] h-[410px] rounded-full border border-primaryGreen/20"
        >
          {/* Subtle Degree Ticks */}
          <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-[8px] font-mono text-primaryGreen/50">
            000°
          </span>
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 text-[8px] font-mono text-primaryGreen/50">
            180°
          </span>
          <span className="absolute left-0 top-1/2 -translate-x-2 -translate-y-1/2 text-[8px] font-mono text-primaryGreen/50">
            270°
          </span>
          <span className="absolute right-0 top-1/2 translate-x-1 -translate-y-1/2 text-[8px] font-mono text-primaryGreen/50">
            090°
          </span>
        </motion.div>

        {/* Mid Ring 3: Segmented Radar HUD */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-[350px] h-[350px] rounded-full border-2 border-transparent border-t-brightEmerald/35 border-r-brightEmerald/35"
        />

        {/* Radar Scanner Arc */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute w-[360px] h-[360px] rounded-full pointer-events-none"
          style={{
            background:
              "conic-gradient(from 0deg, rgba(53, 185, 121, 0.16) 0deg, rgba(53, 185, 121, 0) 55deg, transparent 360deg)",
          }}
        />
      </div>

      {/* LIVING CYBERNETIC HEART WITH REALISTIC DUAL-BEAT CARDIAC PULSE */}
      {/* Systolic contraction (Lub) -> Rebound relaxation (Dub) -> Pause */}
      <motion.div
        animate={{
          scale: [1, 1.042, 0.992, 1.025, 1],
          filter: [
            "drop-shadow(0 0 16px rgba(53, 185, 121, 0.35)) brightness(1)",
            "drop-shadow(0 0 36px rgba(53, 185, 121, 0.75)) brightness(1.08)",
            "drop-shadow(0 0 18px rgba(53, 185, 121, 0.35)) brightness(0.98)",
            "drop-shadow(0 0 28px rgba(53, 185, 121, 0.6)) brightness(1.04)",
            "drop-shadow(0 0 16px rgba(53, 185, 121, 0.35)) brightness(1)",
          ],
        }}
        transition={{
          duration: 1.4,
          repeat: Infinity,
          ease: "easeInOut",
          times: [0, 0.16, 0.3, 0.46, 1],
        }}
        className="relative z-10 w-[420px] sm:w-[460px] h-[420px] sm:h-[460px] flex items-center justify-center cursor-pointer group"
      >
        {/* Clean, Zero-Boundary Alpha Heart Asset (Blends Perfectly) */}
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src="/heart-clean-isolated.png"
            alt="JUSTDIRECT AI — Living Intelligent Robotic Heart Core"
            width={520}
            height={520}
            className="w-full h-full object-contain filter drop-shadow-md"
            priority
          />

          {/* Internal Chamber Pulsating Light Core (Deep ventricular glow that flashes with beat) */}
          <motion.div
            animate={{
              opacity: [0.3, 0.85, 0.35, 0.65, 0.3],
              scale: [0.95, 1.08, 0.96, 1.04, 0.95],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.16, 0.3, 0.46, 1],
            }}
            className="absolute inset-x-1/4 top-1/3 bottom-1/4 bg-radial from-brightEmerald/40 via-mint/20 to-transparent filter blur-xl pointer-events-none rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
};
