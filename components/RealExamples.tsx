import { Mail } from "lucide-react";
import Image from "next/image";

export default function RealExamples() {
  return (
    <section className="w-full bg-white py-24 max-md:py-16">
      <div className="max-w-[1440px] mx-auto px-[100px] max-lg:px-12 max-md:px-6">

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-2 gap-20 max-lg:gap-14 max-md:grid-cols-1 max-md:gap-12">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-[#F5AB40] text-[36px] max-md:text-[28px] font-black leading-tight font-satoshi mb-8">
              Go behind the curtain with real examples and high-scale insights
            </h1>

            <p className="text-black text-[15px] font-medium font-satoshi mb-10">
              You’ll walk away with:
            </p>

            <ul className="space-y-8 max-md:space-y-6">
              {[
                "A clear view of the leadership & workforce capabilities that will matter most over the next 24–36 months.",
                "Insights from high-scale operating environments including the former CLO of McDonald’s on what truly scales and what breaks under pressure.",
                "Signals for where capability gaps may already be forming in your organization.",
                "Peer-validated perspectives from leaders running workforce, talent, and transformation ecosystems at scale.",
                "Actionable insights you can take straight into your next exec meeting.",
              ].map((item, index) => (
                <li key={index} className="flex gap-10 max-md:gap-6 items-start">
                  <span className="w-[4px] h-[59px] bg-[#F5AB40] mt-1 shrink-0"></span>
                  <p className="text-black text-[20px] max-md:text-[16px] leading-[30px] font-medium font-satoshi">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <Image
              src="/horses.png"
              alt="Strategy Illustration"
              width={720}
              height={720}
              className="object-contain max-md:w-full"
            />
          </div>
        </div>

        {/* EMAIL + CTA */}
        <div className="mt-24 max-md:mt-16 flex gap-6 items-center max-md:flex-col max-md:items-stretch">

          {/* Email Input */}
          <div className="w-[606px] max-md:w-full h-[81px] flex items-center gap-4 px-6 rounded-lg bg-[#E7E7E733] focus-within:ring-2 focus-within:ring-[#F5AB40]">
            <Mail className="w-5 h-5 text-[#908787] shrink-0" />

            <input
              type="email"
              placeholder="Enter your work email to confirm your attendance"
              className="flex-1 h-full bg-transparent outline-none text-black font-satoshi text-[18px] max-md:text-[16px] placeholder:text-black/60"
            />
          </div>

          {/* RSVP BUTTON */}
          <button className="h-[81px] w-[251px] max-md:w-full rounded-lg bg-[#F5AB40] text-white text-[18px] font-bold font-satoshi hover:opacity-90 transition">
            RSVP Now
          </button>
        </div>

      </div>
    </section>
  );
}
