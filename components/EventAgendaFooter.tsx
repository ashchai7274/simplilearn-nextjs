import Image from "next/image";
import { Mail } from "lucide-react";

export default function EventAgendaFooter() {
  return (
    <footer className="w-full">
      {/* ================= EVENT AGENDA ================= */}
      <section className="w-full bg-[#00FFFF] py-28 px-6 max-md:py-20">
        <div className="max-w-[1440px] mx-auto px-[100px] max-lg:px-8 max-md:px-4">
          
          {/* Heading */}
          <h2 className="
            text-[#1D4DF4]
            text-[36px]
            font-black
            font-satoshi
            mb-20
            max-md:text-[28px]
            max-md:mb-12
          ">
            Event Agenda
          </h2>

          {/* Cards */}
          <div className="
            bg-white
            grid
            grid-cols-3
            gap-x-14
            gap-y-16
            max-lg:grid-cols-2
            max-md:grid-cols-1
            max-md:gap-y-10
          ">
            <AgendaCard
              title="Welcome & Opening"
              speaker="Sudipto Mitra, CRO Simplilearn"
              description="Why capability-building is now a board-level issue and what’s changing in the workforce landscape."
            />

            <AgendaCard
              title="Keynote: What Enterprise Leaders Are Seeing on the Ground"
              speaker="Rob Lauber, Former CLO McDonald’s"
              description="A grounded view of how AI and AI agents are reshaping work, workflows, and leadership across industries."
            />

            <AgendaCard
              title="Lunch & Executive Conversation"
              speaker="Industry Experts Invited"
              description="What large enterprise talent ecosystems are learning about capability-building at scale."
            />
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <section className="relative w-full h-[420px] max-md:h-auto">
        {/* Background Image */}
        <Image
          src="/footer-bg.png"
          alt="Footer Background"
          fill
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55"></div>

        {/* Content */}
        <div className="
          relative
          z-10
          max-w-[1440px]
          mx-auto
          px-[100px]
          max-lg:px-8
          max-md:px-4
          h-full
          flex
          flex-col
          justify-center
          max-md:py-16
        ">
          <h3 className="
            text-white
            text-[28px]
            font-bold
            font-satoshi
            mb-10
            max-md:text-[22px]
            max-md:mb-6
          ">
            Space is limited.
          </h3>

          {/* Email + Button */}
          <div className="
            mt-24
            flex
            gap-6
            items-center
            max-md:mt-10
            max-md:flex-col
            max-md:items-stretch
          ">
            {/* Email Input */}
            <div
              className="
                w-[606px]
                max-md:w-full
                h-[81px]
                flex
                items-center
                gap-4
                px-6
                rounded-lg
                bg-white
              "
            >
              <Mail className="w-5 h-5 text-[#908787] shrink-0" />

              <input
                type="email"
                placeholder="Enter your work email to confirm your attendance"
                className="
                  flex-1
                  h-full
                  bg-transparent
                  outline-none
                  text-black
                  font-satoshi
                  text-[18px]
                  placeholder:text-black/60
                  max-md:text-[16px]
                "
              />
            </div>

            {/* RSVP BUTTON */}
            <button
              className="
                h-[81px]
                w-[251px]
                max-md:w-full
                rounded-lg
                bg-gradient-to-r
                from-[#F5AB40]
                to-[#F5AB40]
                text-white
                text-[18px]
                font-bold
                font-satoshi
                hover:opacity-90
                transition
              "
            >
              RSVP Now
            </button>
          </div>

          {/* Bottom Bar */}
          <div className="
            mt-16
            flex
            items-center
            justify-between
            max-md:flex-col
            max-md:text-center
            gap-6
          ">
            <Image
              src="/simplilearn-logo.avif"
              alt="Simplilearn"
              width={140}
              height={40}
              className="brightness-0 invert"
            />

            <p className="text-white text-[14px] font-satoshi">
              © 2009–2025 – Simplilearn Solutions. All Rights Reserved.
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
}

/* ================= AGENDA CARD ================= */

function AgendaCard({
  title,
  speaker,
  description,
}: {
  title: string;
  speaker: string;
  description: string;
}) {
  return (
    <div
      className="
        bg-white
        rounded-lg
        px-8
        pt-10
        pb-12
        shadow-[0_4px_34px_rgba(0,0,0,0.15)]
        min-h-[360px]
        flex
        flex-col
        max-md:px-6
        max-md:pt-8
        max-md:pb-10
      "
    >
      <h4 className="
        text-[#1D4DF4]
        text-[20px]
        font-black
        font-satoshi
        mb-6
        leading-[26px]
        max-md:text-[18px]
      ">
        {title}
      </h4>

      <p className="
        text-black
        text-[15px]
        font-bold
        font-satoshi
        mb-6
      ">
        {speaker}
      </p>

      <p className="
        text-black
        text-[16px]
        leading-[28px]
        font-medium
        font-satoshi
        max-md:text-[15px]
      ">
        {description}
      </p>
    </div>
  );
}
