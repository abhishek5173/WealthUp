import React from "react";

function Why({ whyCards }) {
  return (
    <div className="py-10">
      <div className="flex flex-col items-center">
        <h2 className="text-3xl font-semibold text-center text-[#294F7C] mb-3">
          Why Your Wealth Grows Faster With WealthUp
        </h2>
        <p className="text-center tracking-wider text-sm w-[80%] text-[#294F7C] mb-14">
          A smarter investment approach combining expert-curated opportunities,
          dynamic portfolio adjustments, and tax-efficient strategies.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-6 px-10">
        {whyCards.map((c, i) => (
          <div
            key={i}
            className="relative group items-center rounded-2xl overflow-hidden bg-[#F8FAFC33] border-white/90 shadow-sm backdrop-blur-lg border  h-50"
          >
            <div className="absolute inset-0 bg-[#F8FAFC33]" />

            <div className="flex items-center hover:animate-none animate-pulse justify-center">
              <div className="absolute animate-bounce hover:animate-none top-0 w-[90%] backdrop-blur-2xl  flex flex-col items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] h-14 group-hover:h-full bg-[#294F7C] z-20 overflow-hidden hover:rounded-b-none rounded-b-2xl">
                <div className="mt-4 text-white text-sm">{c.title}</div>

                <div className="mt-4 px-4 text-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-150">
                  <p className="text-white text-xs">
                    {c.description ||
                      "Smart curated investment strategies for growth."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Why;
