"use client";

import React, { useRef, useEffect, useState } from "react";

export const HeroVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsLoaded(true))
          .catch((err) => {
            console.log("Video autoplay initialized", err);
          });
      }
    }
  }, []);

  return (
    <div className="relative w-full flex flex-col items-center justify-center select-none py-2">
      {/* 1. Ambient Mint Radiance matching the video's exact #CEE8DE color palette */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_#CEE8DE_0%,_#DDF2E8_45%,_#EEF8F3_68%,_transparent_82%)] rounded-full filter blur-3xl opacity-80 pointer-events-none -z-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] h-[95%] bg-gradient-to-tr from-mint/45 via-paleMint/40 to-transparent rounded-full filter blur-2xl opacity-65 pointer-events-none -z-10" />

      {/* 2. Main Symmetrical Lotus Video Container */}
      <div className="relative w-full max-w-[580px] lg:max-w-[640px] aspect-[1040/720] flex items-center justify-center">
        {/* Symmetrically Centered & Feathered Video */}
        <div className="w-full h-full relative overflow-hidden flex items-center justify-center">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/videos/lotus_poster.jpg"
            onLoadedData={() => setIsLoaded(true)}
            className="w-full h-full object-contain object-center block"
            style={{
              // Seamless feathered radial mask: melts into the background with zero hard edges
              maskImage:
                "radial-gradient(ellipse 50% 50% at 50% 50%, black 68%, rgba(0, 0, 0, 0.88) 78%, rgba(0, 0, 0, 0.35) 90%, transparent 98%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 50% 50% at 50% 50%, black 68%, rgba(0, 0, 0, 0.88) 78%, rgba(0, 0, 0, 0.35) 90%, transparent 98%)",
            }}
          >
            <source src="/videos/justdirect_lotus_seamless_10s.mp4" type="video/mp4" />
            <source src="/videos/justdirect_lotus_hero.mp4" type="video/mp4" />
            <source src="/videos/justdirect_ai_hero_loop.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  );
};
