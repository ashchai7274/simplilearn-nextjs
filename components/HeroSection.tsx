import Image from "next/image";

export default function HeroSection() {
  return (
    <>
      <section className="relative w-full h-[693px] max-md:h-auto max-md:pb-16 overflow-hidden mb-24">
        {/* Background Image */}
        <Image
          src="/hero-bg.jpg"
          alt="Hero background"
          fill
          priority
          className="object-cover"
        />

        {/* Gradient Overlay */}
        <div
          className="absolute inset-0 backdrop-blur-[1px]"
          style={{
            background:
              "linear-gradient(287.08deg, rgba(28,78,241,0.45) -11.11%, rgba(26,60,182,0.45) 106.32%)",
          }}
        />

        {/* Logo */}
        <div
          className="
            absolute z-10
            max-md:left-1/2 max-md:-translate-x-1/2
            max-md:top-6
          "
          style={{
            width: "280px",
            height: "86px",
            top: "100px",
            left: "67px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            src="/simplilearn-logo.avif"
            alt="Simplilearn"
            width={150}
            height={42}
            className="brightness-0 invert"
            priority
          />
        </div>

        {/* Content Block */}
        <div className="absolute inset-0 z-10 max-md:static max-md:mt-24">
          
          {/* Badge Row */}
          <div className="relative w-full h-full max-md:flex max-md:flex-col max-md:items-center max-md:gap-4">
            {/* Invite-Only */}
            <div
              className="max-md:static"
              style={{
                position: "absolute",
                width: "129px",
                height: "34px",
                top: "217px",
                left: "123px",
                backgroundColor: "#00FFFF",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span className="font-extrabold text-[22px] text-[#25286A]">
                Invite-Only
              </span>
            </div>

            {/* Subtitle */}
            <div
              className="max-md:text-center max-md:static text-[#00FFFF] text-[20px]"
              style={{
                position: "absolute",
                width: "320px",
                top: "220px",
                left: "288px",
              }}
            >
              An Executive Roundtable · Lunch
            </div>
          </div>

          {/* Heading */}
          <div
            className="max-md:static max-md:mt-8 max-md:px-4 max-md:text-center"
            style={{
              position: "absolute",
              width: "771px",
              top: "265px",
              left: "102px",
            }}
          >
            <h1 className="text-white text-[46px] font-black leading-[110%] max-md:text-[28px]">
              <span className="text-[#F5AB40]">
                The Skills That Matter Next:
              </span>
              <br />
              <span className="text-[#F5AB40] text-[35px] font-bold max-md:text-[22px]">
                Preparing Your Workforce & Leaders for the AI Era
              </span>
            </h1>
          </div>

          {/* Meta */}
          <div className="max-md:static max-md:mt-10 max-md:flex max-md:flex-col max-md:items-center max-md:gap-4">
            
            {/* Date */}
            <div
              className="flex items-center gap-3 text-white text-[26px] max-md:text-[18px]"
              style={{
                position: "absolute",
                top: "511px",
                left: "102px",
              }}
            >
              <Image src="/calendar.png" alt="" width={24} height={24} />
              February 20, 2026
            </div>

            {/* Location */}
            <div
              className="flex items-center gap-3 text-white text-[22px] font-bold max-md:text-[16px] max-md:text-center"
              style={{
                position: "absolute",
                top: "568px",
                left: "102px",
              }}
            >
              <Image src="/location.png" alt="" width={24} height={24} />
              Chamberlains Steak & Fish House, Dallas
            </div>

          </div>
        </div>
      </section>

      <div className="h-12" />
    </>
  );
}
