"use client";
import Image from "next/image";
import React, { useState } from "react";

function Hero() {
  const [activeGoal, setActiveGoal] = useState("car");
  const [carPrice, setCarPrice] = useState(20);
  const [timeToBuy, setTimeToBuy] = useState(5);

  function RangeSlider({ label, min, max, value, onChange, displayValue }) {
    const pct = ((value - min) / (max - min)) * 100;

    return (
      <div className="w-55">
        <div className="flex justify-between mb-1">
          <span className="text-xs text-blue-800">{label}</span>
          <span className="text-xs font-semibold text-blue-900">
            {displayValue}
          </span>
        </div>

        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 rounded-md appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(
  to right,
  rgba(74,144,226,1) 0%,
  rgba(41,79,124,1) ${pct}%,
  rgba(234, 244, 251, 1) ${pct}%
)`,
          }}
        />
      </div>
    );
  }

  const lumpSumVal = Math.round(((carPrice * 56.5) / 5) * (5 / timeToBuy));
  const sipVal = Math.round(((carPrice * 24) / 20) * (5 / timeToBuy));

  const fmtLump = (v) => (v >= 100 ? `₹ ${(v / 100).toFixed(1)}L` : `₹ ${v}k`);
  const fmtSip = (v) => `₹ ${v}k`;
  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div>
        <div className="inline-flex items-center gap-2 bg-white/70 border border-white/80 rounded-full px-3 py-1 mb-6 backdrop-blur">
          <div className="flex">
            {["/1.png", "/2.png", "/3.png"].map((c, i) => (
              <div
                key={i}
                className={`w-5 h-5 rounded-full overflow-hidden border-2 border-white ${
                  i > 0 ? "-ml-2" : ""
                }`}
              >
                <Image
                  src={c}
                  width={20}
                  height={20}
                  alt="People"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <span className="text-xs  text-gray-500 font-light">
            Trusted by over 2,000 users
          </span>
        </div>

        <h1 className="text-[52px] font-medium leading-[1.2]  text-blue-900 mb-4">
          Plan your life <br />
          <span className="text-blue-900">goals.</span>
          <span className="text-blue-500"> We'll plan</span>
          <br />
          <span className="text-blue-500">the investments.</span>
        </h1>

        <p className="text-sm text-blue-900 mb-8 max-w-xs leading-tight">
          WealthUp helps you achieve goals through personalised goal based
          investing.
        </p>

        <div className="grid grid-cols-2 gap-3 max-w-96">
          {[
            { id: "car", label: "Car", emoji: "/car.png" },
            { id: "travel", label: "Travel", emoji: "/plane.png" },
            { id: "home", label: "Home", emoji: "/home.png" },
            { id: "custom", label: "Custom", emoji: "/target.png" },
          ].map((g) => (
            <button
              key={g.id}
              onClick={() => setActiveGoal(g.id)}
              className={`flex items-center justify-between gap-3 px-5 py-4 h-20 w-40 rounded-xl text-sm font-semibold transition-all
        ${
          activeGoal === g.id
            ? "bg-blue-200/30 backdrop-blur-lg drop-shadow-[#4A90E240] border-[#294F7C] border-2"
            : "bg-[#F8FAFC33] text-gray-700 border border-white/90 shadow-sm"
        }`}
            >
              <Image
                src={g.emoji}
                alt={g.label}
                width={70}
                height={70}
                className="object-contain"
              />

              <span>{g.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="bg-[#F8FAFC33] drop-shadow-[#4A90E240] rounded-3xl p-6 shadow-[0_9px_32px_#4A90E240] border border-[#4A90E2] mb-6">
          <p className="text-center text-sm  text-blue-900 font-medium mb-4">
            Buy a car
          </p>

          <div className="grid grid-cols-[1fr_auto] gap-4">
            <div className="flex flex-col items-center justify-center">
              <RangeSlider
                label="Car price"
                min={5}
                max={100}
                value={carPrice}
                onChange={setCarPrice}
                displayValue={`₹ ${carPrice}L`}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 10,
                  color: "#9ca3af",
                  marginBottom: 14,
                  width: 220,
                }}
              >
                <span>₹ 5L</span>
                <span>₹ 1L</span>
              </div>
              <RangeSlider
                label="Time to buy"
                min={1}
                max={20}
                value={timeToBuy}
                onChange={setTimeToBuy}
                displayValue={`${timeToBuy} years`}
              />

              <button className="w-50 py-2 px-8 hover:scale-110 transition ease-out duration-600 hover:drop-shadow-[#4A90E240] hover:shadow-[0_9px_32px_#4A90E240] text-blue-900 flex items-center justify-between  mt-4 bg-linear-to-br from-[#CFE6F7] to-[#EAF4FB] border border-[#4A90E2] rounded-3xl text-xs font-semibold shadow-sm">
                <span>Let's get your car</span>
                <Image
                  src="/car.png"
                  width={20}
                  height={20}
                  alt="car"
                  className="scale-x-[-1]"
                />
              </button>
            </div>

            <div className="flex flex-col gap-2 min-w-40">
              <div className="bg-white rounded-xl p-3 text-center shadow border border-[#4A90E2]">
                <p className="text-xs text-blue-900">Lump Sum</p>
                <p className="font-semibold text-lg text-[#294F7C]">
                  {fmtLump(lumpSumVal)}
                </p>
              </div>

              <p className="text-xs text-center text-[#294F7C] font-semibold">
                OR
              </p>

              <div className="bg-white rounded-xl p-3 text-center shadow border border-[#4A90E2]">
                <p className="text-xs text-blue-900">Monthly SIP</p>
                <p className="font-semibold text-lg text-[#294F7C]">
                  {fmtSip(sipVal)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center mt-10">
          <div className="relative w-full flex items-center justify-center">
            <Image
              alt="main"
              src="/maincar.png"
              width={400}
              height={400}
              className="relative z-10"
            />

            <Image
              alt="shadow"
              src="/shadowmain.png"
              width={600}
              height={600}
              className="absolute -bottom-10 left-0 z-0 "
            />
          </div>
        </div>

        <div className="absolute -top-5 -right-5 w-52 h-52 bg-blue-300/30 blur-3xl rounded-full -z-10"></div>
      </div>
    </div>
  );
}

export default Hero;
