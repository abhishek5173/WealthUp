"use client";
import { useEffect, useRef, useState } from "react";

const CARD_HEIGHT = 288;
const CARD_GAP = 16;
const PEEK = 14;
const SCROLL_PER_CARD = 300;

export default function How({ howSteps }) {
  const scrollRef = useRef(null);
  const [scrolled, setScrolled] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      setScrolled(el.scrollTop);
    };

    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const stackCount = Math.min(
    howSteps.length - 2,
    Math.floor(scrolled / SCROLL_PER_CARD),
  );

  const isStacking = scrolled > 10;

  const scrollRoom = (howSteps.length - 2) * SCROLL_PER_CARD;
  const stackHeight = CARD_HEIGHT + (howSteps.length - 1) * PEEK;

  const totalHeight = CARD_HEIGHT * 2 + CARD_GAP + scrollRoom;

  return (
    <div className="max-w-5xl mx-auto py-16">
      <h2 className="text-3xl font-semibold text-center text-[#294F7C] mb-2">
        How it Works?
      </h2>
      <p className="text-center text-sm text-[#294F7C] mb-16">
        India's most intelligent investment platform
      </p>

      <div className="relative">
        <div className="sticky top-24 h-[80vh] overflow-hidden">
          <div
            ref={scrollRef}
            className="h-full overflow-y-auto"
            style={{ scrollbarWidth: "none" }}
          >
            <div style={{ height: totalHeight }}>
              <div
                className="sticky"
                style={{
                  top: 0,
                  height: isStacking ? stackHeight : "auto",
                }}
              >
                {howSteps.map((step, i) => {
                  if (!isStacking) {
                    if (i >= 2) return null;
                    return (
                      <div
                        key={i}
                        style={{
                          marginBottom: i === 0 ? CARD_GAP : 0,
                        }}
                      >
                        <StepCard
                          step={step}
                          index={i}
                          totalSteps={howSteps.length}
                        />
                      </div>
                    );
                  }

                  if (i > stackCount + 1) return null;

                  const pos = stackCount + 1 - i;

                  return (
                    <div
                      key={i}
                      className="absolute w-full transition-all duration-500 ease-out"
                      style={{
                        top: `${pos * PEEK}px`,
                        zIndex: 100 - pos,
                        transform: `scale(${1 - pos * 0.03})`,
                        transformOrigin: "top center",
                        filter: `brightness(${1 - pos * 0.08})`,
                        pointerEvents: pos === 0 ? "auto" : "none",
                      }}
                    >
                      <StepCard
                        step={step}
                        index={i}
                        totalSteps={howSteps.length}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepCard({ step, index, totalSteps }) {
  return (
    <div
      className="relative bg-[#F8FAFC] border border-[#4A90E2] rounded-2xl p-8 shadow-md overflow-hidden flex"
      style={{ height: 288 }}
    >
      <div className="z-10">
        <div className="w-12 h-12 rounded-full bg-[#CFE6F7] border border-[#294F7C] flex items-center justify-center mb-5">
          <step.Icon size={20} className="text-[#294F7C]" />
        </div>

        <h3 className="text-xl font-semibold text-[#294F7C] mb-2">
          {step.title}
        </h3>

        <p className="text-[#294F7C] text-sm max-w-md leading-relaxed">
          {step.desc}
        </p>
      </div>

      {index === 0 && (
        <img
          src="/phone.png"
          alt="phone"
          className="absolute right-12 bottom-0 h-64 object-contain z-10"
        />
      )}

      <div className="absolute right-0 top-0 h-full w-[45%] pointer-events-none">
        <div className="absolute inset-0 bg-linear-to-l from-[#4A90E2]/30 to-transparent" />
        <div className="absolute inset-0 bg-[#4A90E2]/40 blur-3xl opacity-60" />
      </div>

      <div className="absolute bottom-4 left-8 flex gap-2 z-10">
        {Array.from({ length: totalSteps }).map((_, bar) => (
          <div
            key={bar}
            className={`h-2 rounded-full transition-all duration-300 ${
              bar === index ? "w-28 bg-[#294F7C]" : "w-8 bg-[#CFE6F7]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
