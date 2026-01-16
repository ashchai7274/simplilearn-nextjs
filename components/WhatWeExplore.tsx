import {
  RefreshCw,
  Users,
  Brain,
  Shield,
  Rocket,
  BarChart3,
} from "lucide-react";

export default function WhatWeExplore() {
  return (
    <section className="w-full bg-[#D2E1FF80] pt-32 pb-36 max-md:pt-20 max-md:pb-24">
      {/* OUTER CONTAINER */}
      <div className="max-w-[1280px] mx-auto px-12 max-md:px-6">
        
        {/* Heading */}
        <h1 className="
          text-[#F5AB40]
          font-black
          text-[40px]
          leading-[100%]
          mb-6
          font-satoshi
          max-md:text-[28px]
        ">
          What We’ll Explore
        </h1>

        {/* Subheading */}
        <p className="
          text-black
          text-[25px]
          font-medium
          leading-[100%]
          mb-20
          font-satoshi
          max-md:text-[18px]
          max-md:mb-12
        ">
          The critical shifts every enterprise must plan for:
        </p>

        {/* Cards Grid */}
        <div className="
          grid
          grid-cols-3
          gap-x-12
          gap-y-14
          max-lg:grid-cols-2
          max-md:grid-cols-1
          max-md:gap-y-8
        ">
          <Card icon={<RefreshCw />} title="Skills Decay" description="every 2–3 years faster for technical skills" />
          <Card icon={<Users />} title="Manager Role Shift" description="orchestrating people + AI agents" />
          <Card icon={<Brain />} title="Leaders + AI Co-Pilots" description="requires sensemaking and systems thinking" />
          <Card icon={<Shield />} title="Frontline Capability" description="now depends on digital fluency" />
          <Card icon={<BarChart3 />} title="Core Human Capabilities" description="analytical reasoning and scenario planning" />
          <Card icon={<Rocket />} title="Winning Organizations" description="predict skills ahead of demand" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- CARD ---------------- */

function Card({
  icon,
  title,
  description,
  highlighted = false,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`
        bg-white
        rounded-xl
        px-10
        py-9
        min-h-[150px]
        shadow-[0_14px_34px_rgba(0,0,0,0.12)]
        ${highlighted ? "border-2 border-[#6B7AAE]" : "border border-transparent"}
        max-md:px-6
        max-md:py-7
      `}
    >
      <div className="flex gap-6 max-md:gap-4">
        {/* Icon */}
        <div className="text-[#1C4EF1] w-6 h-6 mt-1 shrink-0">
          {icon}
        </div>

        {/* Content */}
        <div>
          <h3 className="
            text-black
            font-bold
            text-[17px]
            mb-3
            font-satoshi
            max-md:text-[16px]
          ">
            {title}
          </h3>

          <p className="
            text-black
            text-[15px]
            leading-[150%]
            font-satoshi
            max-md:text-[14px]
          ">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
