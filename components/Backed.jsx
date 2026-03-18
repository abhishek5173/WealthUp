import Image from "next/image";
import React from "react";

function Backed() {
  return (
    <div>
      <div className="bg-transparent backdrop-blur-xl border-white/90 shadow-sm rounded-2xl px-2 py-6 border ">
        <p className="text-center text-sm  text-[#294F7C] font-semibold mb-4">
          Backed By
        </p>
        <div className="flex justify-center items-center gap-8 flex-wrap">
          {[
            "/irdai.png",
            "/gov-login.png",
            "/startupindia.png",
            "/nvidia.png",
            "/razorpay.png",
            "/amfi.png",
            "/wadhwani.png",
          ].map((name) => (
            <span
              key={name}
              className="font-bold text-sm text-gray-700 opacity-80"
            >
              <Image src={name} width={100} height={100} alt="logos" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Backed;
