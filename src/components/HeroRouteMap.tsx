"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { homeContent, type HeroRouteOption } from "@/content/home";
import { Button } from "./Button";

const ROUTE_PATHS: Record<
  HeroRouteOption["id"],
  {
    d1: string;
    d2: string;
    startY: number;
    stopY: number;
    destY: number;
  }
> = {
  fresher: {
    d1: "M 92 64 C 155 64, 175 110, 232 110",
    d2: "M 268 110 C 330 110, 355 150, 412 150",
    startY: 64,
    stopY: 110,
    destY: 150,
  },
  "career-gap": {
    d1: "M 92 150 C 155 150, 175 110, 232 110",
    d2: "M 268 110 C 330 110, 355 64, 412 64",
    startY: 150,
    stopY: 110,
    destY: 64,
  },
  "non-it": {
    d1: "M 92 236 C 155 236, 175 194, 232 194",
    d2: "M 268 194 C 330 194, 355 236, 412 236",
    startY: 236,
    stopY: 194,
    destY: 236,
  },
};

export function HeroRouteMap() {
  const [selectedId, setSelectedId] = useState<HeroRouteOption["id"]>("fresher");
  const heroRef = useRef<HTMLElement>(null);
  const isInView = useInView(heroRef, { amount: 0.1 });
  const shouldReduceMotion = useReducedMotion();

  const activeRoute =
    homeContent.hero.routes.find((r) => r.id === selectedId) ??
    homeContent.hero.routes[0];

  const animateParticles = isInView && !shouldReduceMotion;

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-line/70 bg-void pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Faint perspective grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, #22337A 1px, transparent 1px), linear-gradient(to bottom, #22337A 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 30%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 30%, #000 40%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Headline & CTAs (renders immediately) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-deck/80 px-3.5 py-1.5 text-xs font-medium text-mute">
              <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
              <span>{homeContent.hero.routeMapTitle}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {homeContent.hero.headline}
            </h1>

            <p className="max-w-xl text-base text-mute sm:text-lg leading-relaxed">
              {homeContent.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button href={homeContent.hero.primaryCta.href} variant="primary">
                {homeContent.hero.primaryCta.label}
              </Button>
              <Button href={homeContent.hero.secondaryCta.href} variant="secondary">
                {homeContent.hero.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* Right: Interactive SVG Route Map */}
          <div className="lg:col-span-6">
            <div className="bento-tile p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-mute">
                  {homeContent.hero.routeMapHint}
                </p>
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Starting background">
                  {homeContent.hero.routes.map((route) => {
                    const isSelected = route.id === selectedId;
                    return (
                      <button
                        key={route.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedId(route.id)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-blue text-ink"
                            : "border border-line bg-void text-mute hover:text-ink hover:border-blue/60"
                        }`}
                      >
                        {route.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SVG Route Diagram */}
              <div className="rounded-2xl border border-line/80 bg-void/80 p-3 sm:p-4">
                <svg
                  viewBox="0 0 520 300"
                  className="w-full h-auto"
                  role="img"
                  aria-label={`Career route map showing ${activeRoute.label} connecting through ${activeRoute.stopLabel} to ${activeRoute.destinationLabel}`}
                >
                  {/* Column headers */}
                  <text x="52" y="24" textAnchor="middle" fill="#A7B3DA" fontSize="11" fontWeight="600">
                    Start
                  </text>
                  <text x="250" y="24" textAnchor="middle" fill="#A7B3DA" fontSize="11" fontWeight="600">
                    Prepare
                  </text>
                  <text x="456" y="24" textAnchor="middle" fill="#A7B3DA" fontSize="11" fontWeight="600">
                    Outcome
                  </text>

                  {/* Paths */}
                  {(Object.keys(ROUTE_PATHS) as HeroRouteOption["id"][]).map((id) => {
                    const p = ROUTE_PATHS[id];
                    const isActive = id === selectedId;
                    return (
                      <g key={id}>
                        <path
                          d={p.d1}
                          fill="none"
                          stroke={isActive ? "#2F6BFF" : "#22337A"}
                          strokeWidth={isActive ? 2.5 : 1.5}
                          strokeOpacity={isActive ? 1 : 0.65}
                        />
                        <path
                          d={p.d2}
                          fill="none"
                          stroke={isActive ? "#62C247" : "#22337A"}
                          strokeWidth={isActive ? 2.5 : 1.5}
                          strokeOpacity={isActive ? 1 : 0.65}
                        />
                        {animateParticles && isActive && (
                          <>
                            <motion.circle
                              r="4"
                              fill="#FFC928"
                              initial={{ offsetDistance: "0%", opacity: 0 }}
                              animate={{
                                offsetDistance: ["0%", "100%"],
                                opacity: [0, 1, 1, 0],
                              }}
                              transition={{
                                duration: 2.6,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                              style={{
                                offsetPath: `path("${p.d1}")`,
                              }}
                            />
                            <motion.circle
                              r="4"
                              fill="#62C247"
                              initial={{ offsetDistance: "0%", opacity: 0 }}
                              animate={{
                                offsetDistance: ["0%", "100%"],
                                opacity: [0, 1, 1, 0],
                              }}
                              transition={{
                                duration: 2.6,
                                delay: 1.3,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                              style={{
                                offsetPath: `path("${p.d2}")`,
                              }}
                            />
                          </>
                        )}
                      </g>
                    );
                  })}

                  {/* Starting Nodes (interactive) */}
                  {homeContent.hero.routes.map((route) => {
                    const y = ROUTE_PATHS[route.id].startY;
                    const isActive = route.id === selectedId;
                    return (
                      <g
                        key={route.id}
                        onClick={() => setSelectedId(route.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedId(route.id);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label={`Select ${route.label} route`}
                        className="cursor-pointer focus:outline-none"
                      >
                        <rect
                          x="10"
                          y={y - 18}
                          width="104"
                          height="36"
                          rx="18"
                          fill={isActive ? "#2F6BFF" : "#0C1640"}
                          stroke={isActive ? "#EEF2FF" : "#22337A"}
                          strokeWidth="1.5"
                        />
                        <text
                          x="62"
                          y={y + 4}
                          textAnchor="middle"
                          fill="#EEF2FF"
                          fontSize="11"
                          fontWeight="600"
                        >
                          {route.label === "Non-IT background" ? "Non-IT" : route.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Middle Stops */}
                  {[
                    { label: "Training", y: 110 },
                    { label: "Internship", y: 194 },
                  ].map((stop) => {
                    const isActive = activeRoute.stopLabel === stop.label;
                    return (
                      <g key={stop.label}>
                        <rect
                          x="206"
                          y={stop.y - 18}
                          width="88"
                          height="36"
                          rx="12"
                          fill="#0C1640"
                          stroke={isActive ? "#2F6BFF" : "#22337A"}
                          strokeWidth={isActive ? "2" : "1.5"}
                        />
                        <text
                          x="250"
                          y={stop.y + 4}
                          textAnchor="middle"
                          fill={isActive ? "#EEF2FF" : "#A7B3DA"}
                          fontSize="11"
                          fontWeight="600"
                        >
                          {stop.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Destination Nodes */}
                  {[
                    { label: "IT support", y: 64 },
                    { label: "Software", y: 150 },
                    { label: "Non-IT roles", y: 236 },
                  ].map((dest) => {
                    const isActive = activeRoute.destinationLabel === dest.label;
                    return (
                      <g key={dest.label}>
                        <rect
                          x="408"
                          y={dest.y - 18}
                          width="102"
                          height="36"
                          rx="18"
                          fill={isActive ? "#102820" : "#0C1640"}
                          stroke={isActive ? "#62C247" : "#22337A"}
                          strokeWidth={isActive ? "2" : "1.5"}
                        />
                        <text
                          x="459"
                          y={dest.y + 4}
                          textAnchor="middle"
                          fill={isActive ? "#62C247" : "#A7B3DA"}
                          fontSize="11"
                          fontWeight="600"
                        >
                          {dest.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Selected route summary */}
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-[14px] border border-line bg-void/60 p-4">
                <p className="text-sm text-ink leading-relaxed">{activeRoute.summary}</p>
                <Link
                  href={activeRoute.linkHref}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
                >
                  <span>{activeRoute.linkLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
