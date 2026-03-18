import { ArrowRight, Ellipse } from "lucide-react";
import Image from "next/image";
import React from "react";

function Cta() {
  return (
    <>
      <div className="bg-[#EAF4FB] relative overflow-hidden border border-[#294F7C] rounded-4xl p-10 flex justify-between items-center shadow-xl ">
        <Image
          src="/perlin.png"
          width={100}
          height={100}
          alt="bg"
          className="w-full h-full absolute"
        />
        <div className="z-10">
          <Ellipse
            size={450}
            color="#4A90E2"
            fill="#4A90E2"
            className="blur-sm absolute -top-40 -left-12 opacity-15"
          />
          <h3 className="text-[#294F7C] text-3xl font-semibold">
            Your Goals Deserve a Plan
          </h3>
          <p className="text-[#294F7C] text-xs mt-1">
            Start your personalized investment roadmap in minutes.
          </p>
        </div>
        <button className="py-3 z-10 bg-linear-to-r from-[#4A90E2] flex items-center justify-center  to-[#294F7C] rounded-4xl text-white font-light text-medium px-8 shadow">
          Create your investment plan{" "}
          <span className="mt-1 ml-2">
            <ArrowRight size={14} />
          </span>
        </button>
      </div>
    </>
  );
}

export default Cta;
