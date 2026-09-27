import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import gsap from 'gsap';
import { Network, Users, Sparkles, Cat } from 'lucide-react';

interface HeroProps {
  onExploreExperience?: () => void;
  onExploreOpenSource?: () => void;
  onExploreResearch?: () => void;
}

const LEADERSHIP_ROLES = [
  'Technical Leader',
  'Software Architect',
  'Distributed Systems Lead',
  'Applied AI & Optimization Specialist',
  'Computational Physicist',
];

export const Hero: React.FC<HeroProps> = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Video HLS background
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const hlsUrl = 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';
    let hlsInstance: Hls | null = null;

    if (Hls.isSupported()) {
      hlsInstance = new Hls({ enableWorker: true, lowLatencyMode: true });
      hlsInstance.loadSource(hlsUrl);
      hlsInstance.attachMedia(video);
      hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = hlsUrl;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {});
      });
    }

    return () => {
      if (hlsInstance) hlsInstance.destroy();
    };
  }, []);

  // GSAP Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.name-reveal',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.1, delay: 0.1 }
      );

      tl.fromTo(
        '.blur-in',
        { opacity: 0, filter: 'blur(8px)', y: 15 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.9, stagger: 0.08 },
        0.25
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Cycle leadership roles
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % LEADERSHIP_ROLES.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[85vh] w-full flex flex-col justify-center items-center overflow-hidden bg-bg px-6 sm:px-8 lg:px-12 pt-16 pb-20 border-b border-stroke/40 text-center"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-105 opacity-40"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1100px] mx-auto w-full flex flex-col items-center">
        {/* Eyebrow */}
        <div className="blur-in flex items-center justify-center gap-3 mb-6">
          <span className="w-8 h-px bg-[#89AACC]" />
          <span className="text-xs text-[#89AACC] uppercase tracking-[0.3em] font-mono font-medium">
            Technical Leadership & Distributed Architecture
          </span>
          <span className="w-8 h-px bg-[#89AACC]" />
        </div>

        {/* Main Name: Ricardo Leal (Centered) */}
        <h1 className="name-reveal text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display italic leading-[0.92] tracking-tight text-text-primary mb-6 text-center">
          Ricardo Leal
        </h1>

        {/* Cycling Role (Centered, with fixed height to completely eliminate mobile shifts) */}
        <div className="blur-in w-full max-w-3xl mb-8 flex flex-col items-center justify-center text-center">
          {/* Strict fixed-height container so changing roles never causes viewport/layout shift on mobile */}
          <div className="h-14 sm:h-12 w-full flex items-center justify-center px-2">
            <p className="text-[15px] xs:text-base sm:text-2xl md:text-3xl text-text-primary/95 leading-snug text-center">
              <span className="font-light">Experienced </span>
              <span
                key={roleIndex}
                className="font-display italic text-[#89AACC] animate-role-fade-in inline-block"
              >
                {LEADERSHIP_ROLES[roleIndex]}
              </span>
            </p>
          </div>
          <p className="text-muted font-light text-xs sm:text-base md:text-lg mt-1 max-w-2xl leading-normal text-center px-4">
            — bridging deep mathematical foundations with production software delivery.
          </p>
        </div>

        {/* Executive Summary / About Me (Centered, 6+ years of experience) */}
        <p className="blur-in text-sm sm:text-base md:text-lg text-muted max-w-3xl mb-12 leading-relaxed font-light text-center mx-auto">
          Technical Leader and Software Architect with <span className="text-text-primary font-medium">6+ years of experience</span> designing
          distributed systems, scalable backend platforms, and AI-enabled applications. Proven record leading engineering teams, defining
          technical roadmaps, and owning mission-critical systems from architectural discovery to production rollout. Strong background in
          <span className="text-text-primary font-medium"> Python, Rust, distributed task queues, Temporal, cloud-native infrastructure, and Operations Research (OR)</span>.
        </p>

        {/* 4 Pillars of Leadership & Identity */}
        <div className="blur-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full pt-8 border-t border-stroke/50 text-left">
          <div className="p-4 rounded-2xl bg-surface/40 border border-stroke/60">
            <div className="w-8 h-8 rounded-lg bg-surface border border-stroke flex items-center justify-center text-[#89AACC] mb-3">
              <Users className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-medium text-text-primary mb-1">
              Engineering Leadership
            </h2>
            <p className="text-xs text-muted leading-relaxed font-light">
              Mentoring backend engineers, establishing architectural standards, code reviews, and cross-team roadmaps.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface/40 border border-stroke/60">
            <div className="w-8 h-8 rounded-lg bg-surface border border-stroke flex items-center justify-center text-[#89AACC] mb-3">
              <Network className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-medium text-text-primary mb-1">
              Distributed Systems
            </h2>
            <p className="text-xs text-muted leading-relaxed font-light">
              High-throughput ingestion pipelines, Temporal workflow state, Kafka event architectures, and resilient task queues.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface/40 border border-stroke/60">
            <div className="w-8 h-8 rounded-lg bg-surface border border-stroke flex items-center justify-center text-[#89AACC] mb-3">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-medium text-text-primary mb-1">
              Optimization & Applied AI
            </h2>
            <p className="text-xs text-muted leading-relaxed font-light">
              Formulating linear, genetic, and heuristic solvers alongside Model Context Protocol (MCP) AI agents.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface/40 border border-stroke/60">
            <div className="w-8 h-8 rounded-lg bg-surface border border-stroke flex items-center justify-center text-[#89AACC] mb-3">
              <Cat className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-medium text-text-primary mb-1">
              Scientific Background & Life
            </h2>
            <p className="text-xs text-muted leading-relaxed font-light">
              MSc. Computational Science & BSc. Physics. Passionate about Molecular Dynamics and proud owner of a Siamese cat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
