"use client";
import { BriefcaseBusiness, File, TrendingUp } from "lucide-react";
import React, { useState, useEffect } from "react";

function Investment({ investments }) {
  const [activeInv, setActiveInv] = useState("mf");

  useEffect(() => {
    const items = ["mf", "bond", "inv"];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % items.length;
      setActiveInv(items[index]);
    }, 2000);

    return () => clearInterval(interval); 
  }, []);

  function TiltCard({ label, Icon, active, onClick }) {
    return (
      <div
        onClick={onClick}
        className="relative w-37.5 -rotate-45 skew-12 cursor-pointer group"
      >
        <div
          className={`
          absolute inset-0 rounded-2xl border border-[#4A90E2]
          transition-all duration-300
          ${
            active
              ? "bg-[#1e3a5f] translate-y-1 -translate-x-1"
              : "bg-[#CFE6F7] translate-y-1 -translate-x-1"
          }
        `}
        />

        <div
          className={`
          relative px-4 py-4.5 rounded-2xl border border-[#4A90E2]
          flex items-center justify-center gap-3
          transition-all duration-300 ease-in-out
          ${
            active
              ? "bg-[#294F7C] text-white shadow-[0_16px_40px_rgba(30,58,95,0.35)] -translate-y-1"
              : "bg-white text-[#294F7C] shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
          }
          group-hover:-translate-y-1
        `}
        >
          <div
            className={`
            w-8 h-8 rounded-full flex items-center justify-center
            ${active ? "bg-white/80" : "bg-blue-50"}
          `}
          >
            <Icon size={16} color="#294F7C" />
          </div>

          <span className="text-[12px] font-semibold text-center leading-snug">
            {label}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-semibold text-center text-[#294F7C]  mb-2 mt-10">
        Multiple ways to grow your wealth
      </h2>
      <p className="text-center tracking-wider text-sm text-[#294F7C] mb-14">
        Diversified investment options selected and optimized by WealthUp.
      </p>

      <div className="flex justify-center items-start gap-18 h-34 mb-0">
        <TiltCard
          label="Mutual Funds"
          Icon={TrendingUp}
          active={activeInv === "mf"}
          onClick={() => setActiveInv("mf")}
        />

        <TiltCard
          label="Bonds"
          Icon={File}
          active={activeInv === "bond"}
          onClick={() => setActiveInv("bond")}
        />

        <TiltCard
          label={
            <>
              Invoice <br /> Discounting
            </>
          }
          Icon={BriefcaseBusiness}
          active={activeInv === "inv"}
          onClick={() => setActiveInv("inv")}
        />
      </div>

      <div className="grid grid-cols-3 bg-[#F8FAFC1A] backdrop-blur-xl rounded-2xl border border-[#4A90E2] shadow overflow-hidden">
        {investments.map((inv) => (
          <button
            key={inv.id}
            onClick={() => setActiveInv(inv.id)}
            className={`p-6 text-left transition-all
              ${activeInv === inv.id ? "bg-[#1e3a5f] text-white" : "text-gray-700"}
              `}
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                className={`p-2 rounded-full ${activeInv === inv.id ? "bg-[#F8FAFC]" : "bg-blue-50 border border-[#4A90E2]"}`}
              >
                <inv.Icon color="#294F7C" size={16} />
              </div>
              <span className="font-semibold">{inv.label}</span>
            </div>
            <p
              className={`text-xs ${activeInv === inv.id ? "text-white/70" : "text-gray-500"}`}
            >
              {inv.desc}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Investment;
