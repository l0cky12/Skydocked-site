"use client";
import { useEffect, useRef, useId } from "react";
import { outline } from "@/lib/mark";

function Face() {
  const glint = useId();
  const eyes = useRef<SVGGElement>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const look = (event: PointerEvent) => {
      const node = eyes.current;
      if (!node || motion.matches || event.pointerType === "touch") return;
      const box = node.getBoundingClientRect();
      const x = Math.tanh((event.clientX - box.x) / 130) * 6 + 4;
      const y = Math.tanh((event.clientY - box.y) / 150) * 5;
      node.setAttribute("transform", `translate(${x} ${y})`);
    };
    document.addEventListener("pointermove", look);
    return () => document.removeEventListener("pointermove", look);
  }, []);
  return (
    <>
      <defs>
        <radialGradient id={glint} cx=".37" cy=".23" r=".78">
          <stop stopColor="#fff" />
          <stop offset=".65" stopColor="#fafafa" />
          <stop offset="1" stopColor="#b3b2b6" />
        </radialGradient>
      </defs>
      <path d={outline} fill={`url(#${glint})`} stroke="#161617" strokeWidth="2.7" />
      <g ref={eyes}>
        <g className="eyes">
          <g fill="#171717">
            <rect x="26" y="39" width="9" height="22" rx="4.5" />
            <rect x="45" y="39" width="9" height="22" rx="4.5" />
          </g>
          <g fill="white">
            <circle cx="32" cy="44" r="2" />
            <circle cx="51" cy="44" r="2" />
          </g>
        </g>
      </g>
    </>
  );
}

export function Orbit() {
  const visor = useId();
  const trim = useId();
  const star = useId();
  return (
    <div className="orbit" aria-hidden="true">
      <svg viewBox="0 0 1280 814">
        <defs>
          <linearGradient id={trim} x1="0" y1="0" x2=".4" y2="1">
            <stop stopColor="white" />
            <stop offset=".75" stopColor="#eee" />
            <stop offset="1" stopColor="#aaaab1" />
          </linearGradient>
          <radialGradient id={visor} cx=".45" cy=".57" r=".55">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset=".78" stopColor="white" stopOpacity=".04" />
            <stop offset=".95" stopColor="#c4c3cd" stopOpacity=".35" />
            <stop offset="1" stopColor="#f5f5ff" stopOpacity=".7" />
          </radialGradient>
          <path id={star} d="M0 -11Q1 -1 9 0Q1 1 0 11Q-1 1 -9 0Q-1 -1 0 -11" fill="currentColor" />
        </defs>
        <g transform="translate(930 355) rotate(14)">
          <path
            d="M0 99 C125 226 306 118 273 21 C253 -46 183 17 309 20 Q372 25 447 -88"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          <g fill={`url(#${trim})`} stroke="#17171a" strokeWidth="4">
            <rect x="-73" y="91" width="146" height="36" rx="18" />
            <rect x="-140" y="-26" width="280" height="63" rx="22" />
          </g>
          <circle r="126" fill="#141417" stroke="#aaaab0" strokeWidth="3" />
          <g transform="translate(-92 -78) scale(1.79)">
            <Face />
          </g>
          <circle r="126" fill={`url(#${visor})`} stroke="#fafafa" strokeWidth="2" />
          <path
            d="M-99 -39 Q-86 -78 -48 -94 M-30 -101 l10 -2"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            opacity=".8"
          />
          <path d="M101 36 Q83 86 34 101" stroke="white" strokeWidth="2" fill="none" opacity=".6" />
        </g>
        <use href={`#${star}`} x="739" y="285" />
        <use href={`#${star}`} x="1116" y="431" />
        <use href={`#${star}`} transform="translate(1094 451) scale(.6)" />
        <g transform="translate(695 456) rotate(-19) scale(.8)">
          <path d="M0 0l52 -19 -16 48 -10 -20 -10 11 2 -15z" fill="currentColor" />
          <path d="M18 5L52 -19 26 9 16 20z" fill="#aaa" />
        </g>
        <path
          d="M683 478 q-33 51 -102 27"
          stroke="currentColor"
          strokeOpacity=".55"
          strokeWidth="2"
          strokeDasharray="5 8"
          fill="none"
        />
      </svg>
    </div>
  );
}

function Skyline() {
  const star = useId();
  return (
    <svg className="skyline" viewBox="0 0 1200 200" aria-hidden="true">
      <defs>
        <path id={star} d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10" fill="currentColor" />
      </defs>
      <use href={`#${star}`} transform="translate(85 78) scale(.72)" />
      <use href={`#${star}`} transform="translate(320 40) scale(.63)" />
      <use href={`#${star}`} transform="translate(856 100) scale(.65)" />
      <use href={`#${star}`} transform="translate(1087 33) scale(.88)" />
      <use href={`#${star}`} transform="translate(1110 50) scale(.43)" />
      <path
        transform="translate(939 43) scale(1.27)"
        fill="var(--curl)"
        d="M75 13.75A44 44 0 1 0 94 50V27L78 39Q69 36 60 39L43 28V51Q43 62 54 68C26 73 20 49 31 32Q44 14 75 13.75Z"
      />
      <path
        d="M863 137Q892 152 911 132"
        fill="none"
        stroke="currentColor"
        opacity=".5"
        strokeWidth="1.5"
        strokeDasharray="4 5"
      />
      <path d="m902 130 19-11-6 19-4-7z" fill="currentColor" />
    </svg>
  );
}
export function Sky({ title }: { title: string }) {
  return (
    <div className={title.length > 8 ? "sky long" : "sky"}>
      <Skyline />
      <h1>{title}</h1>
    </div>
  );
}
