"use client";
import { useState } from "react";
import {
  Landmark,
  Wallet,
  FileText,
  Target,
  TrendingUp,
  File,
  BriefcaseBusiness,
  UserCheck,
  Cpu,
  Briefcase,
  IndianRupee,
  Search,
} from "lucide-react";
import How from "@/components/How";
import Cta from "@/components/Cta";
import Why from "@/components/Why";
import Investment from "@/components/Investment";
import Backed from "@/components/Backed";
import Hero from "@/components/Hero";
import Image from "next/image";

export default function Home() {
  const investments = [
    {
      id: "mf",
      label: "Mutual Funds",
      Icon: TrendingUp,
      desc: "Professionally managed portfolios designed to grow your wealth over the long term. Diversified across sectors and asset classes to balance risk and returns.",
    },
    {
      id: "bond",
      label: "Bonds",
      Icon: File,
      desc: "Stable income-generating investments for predictable and steady returns. Ideal for investors seeking lower volatility and consistent cash flow.",
    },
    {
      id: "inv",
      label: "Invoice Discounting",
      Icon: BriefcaseBusiness,
      desc: "Access short-term investment opportunities backed by verified business invoices. Earn attractive returns while supporting real business transactions.",
    },
  ];

  const whyCards = [
    {
      title: "Handpicked Investments",
      description:
        "Every investment opportunity is analysed across 100+ parameters, including risk, consistency, and long-term performance.Only the most reliable and goal-aligned investments make it into your portfolio.",
    },
    {
      title: "Capitalizing on Opportunities",
      description:
        "Markets move constantly, and static portfolios miss opportunities. We continuously monitor market conditions and recommend timely portfolio adjustments to improve returns while managing risk.",
    },
    {
      title: "Optimized for Tax Efficiency",
      description:
        "Your investment strategy is designed to deliver the highest possible post-tax returns. We optimize asset allocation and investment choices to reduce unnecessary tax impact over time.",
    },
  ];

  const howSteps = [
    {
      Icon: Search,
      title: "Define Your Goal",
      desc: "Start by defining what you want to achieve whether it’s buying a car, travelling, or building long-term wealth. Tell us the goal amount and timeline, and we’ll create a personalized investment plan to help you get there.",
    },
    {
      Icon: UserCheck,
      title: "Setup Your Investment Account",
      desc: "Complete a simple and secure account setup with quick KYC verification. This allows you to invest seamlessly through regulated platforms and start building your portfolio.",
    },
    {
      Icon: TrendingUp,
      title: "Invest in Curated Opportunities",
      desc: "Access carefully selected investment opportunities across mutual funds, bonds, and other assets. Each investment is chosen to align with your goals and optimize long-term returns.",
    },
    {
      Icon: Cpu,
      title: "AIM (Adaptive Investment Model)",
      desc: "As your portfolio grows, our Adaptive Investment Model adjusts the asset allocation automatically. This helps improve returns while keeping your investments aligned with your goals.",
    },
  ];

  return (
    <div className="font-sans min-h-screen bg-linear-to-br from-blue-50 via-sky-200 to-blue-300 overflow-x-hidden">
      <div className="fixed w-full z-20 border-b backdrop-blur-xl border-white/50 ">
        <nav className="max-w-7xl top-0 h-20 mx-auto px-12 z-50 flex justify-between items-center py-3">
          <span className="text-xl font-bold text-slate-800">
            <Image src="/image.png" width={100} height={100} alt="logo" />
          </span>
          <button className="px-8 py-2 rounded-full border border-blue-300 shadow-md  shadow-blue-400 bg-linear-to-br from-blue-100 via-sky-150 to-blue-200 text-sm font-semibold text-blue-900">
            Login
          </button>
        </nav>
      </div>

      <section className="w-full max-w-275 mx-auto px-12 py-16 mt-22 mb-8">
        <Hero />
      </section>

      <div className="max-w-275 mx-auto px-12 pb-16">
        <Backed />
      </div>

      <section className="max-w-225 mx-auto px-12 pb-28">
        <Investment investments={investments} />
      </section>

      <section className="max-w-225 mx-auto px-12 pb-20">
        <Why whyCards={whyCards} />
      </section>

      <section className="max-w-225 mx-auto px-12 pb-28">
        <Cta />
      </section>

      <section className="max-w-225 mx-auto px-12 pb-24">
        <How howSteps={howSteps} />
      </section>
    </div>
  );
}
