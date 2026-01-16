import Image from "next/image";

export default function FeaturedSpeakers() {
  return (
    <section className="w-full bg-gradient-to-b from-[#1D4DF4] to-[#112D8E] py-28 max-md:py-20">
      <div className="max-w-[1440px] mx-auto px-[100px] max-lg:px-8 max-md:px-4">

        {/* Heading */}
        <h1 className="
          text-[#00FFFF]
          font-[900]
          text-[40px]
          mb-28
          font-satoshi
          max-md:text-[30px]
          max-md:mb-16
        ">
          Featured Speakers
        </h1>

        {/* SPEAKERS */}
        <div className="flex flex-col gap-28 max-md:gap-20">

          {/* Speaker 1 */}
          <div className="
            grid
            grid-cols-[300px_1fr]
            gap-20
            items-start
            max-md:grid-cols-1
            max-md:gap-8
          ">
            <Image
              src="/rob Lauber.jpg"
              alt="Rob Lauber"
              width={260}
              height={260}
              className="rounded-lg object-cover max-md:mx-auto"
            />

            <div className="pt-2 max-md:pt-0 max-md:text-center">
              <h2 className="
                text-[#00FFFF]
                text-[30px]
                font-[900]
                mb-6
                font-satoshi
                ml-[110px]
                max-md:ml-0
                max-md:text-[24px]
              ">
                Rob Lauber
              </h2>

              <p className="
                text-white
                text-[24px]
                leading-[36px]
                font-[500]
                font-satoshi
                max-w-[820px]
                ml-[110px]
                max-md:ml-0
                max-md:text-[18px]
                max-md:leading-[30px]
                max-md:text-left
              ">
                Rob Lauber is a global workforce and capability-building leader
                with over 25 years of experience helping organizations prepare
                leaders and frontline teams for change. Most recently, he served
                as SVP and Chief Learning Officer at McDonald’s, leading learning
                and development across 37,000+ restaurants worldwide.
              </p>
            </div>
          </div>

          {/* Speaker 2 */}
          <div className="
            grid
            grid-cols-[260px_1fr]
            gap-20
            items-start
            max-md:grid-cols-1
            max-md:gap-8
          ">
            <Image
              src="/Krishna Kumar.png"
              alt="Krishna Kumar"
              width={260}
              height={260}
              className="rounded-lg object-cover max-md:mx-auto"
            />

            <div className="pt-2 max-md:text-center">
              <h2 className="
                text-[#00FFFF]
                text-[30px]
                font-[900]
                mb-6
                font-satoshi
                ml-[140px]
                max-md:ml-0
                max-md:text-[24px]
              ">
                Krishna Kumar
              </h2>

              <p className="
                text-white
                text-[24px]
                leading-[36px]
                font-[500]
                font-satoshi
                max-w-[820px]
                ml-[140px]
                max-md:ml-0
                max-md:text-[18px]
                max-md:leading-[30px]
                max-md:text-left
              ">
                Krishna Kumar is the Founder and CEO of Simplilearn, working
                closely with enterprises navigating workforce transformation
                driven by AI and digital change.
              </p>
            </div>
          </div>

          {/* Speaker 3 */}
          <div className="
            grid
            grid-cols-[240px_1fr]
            gap-20
            items-start
            max-md:grid-cols-1
            max-md:gap-8
          ">
            <Image
              src="/Sudipto Mitra.jpg"
              alt="Sudipto Mitra"
              width={260}
              height={260}
              className="rounded-lg object-cover max-md:mx-auto"
            />

            <div className="pt-2 max-md:text-center">
              <h2 className="
                text-[#00FFFF]
                text-[30px]
                font-[900]
                mb-6
                font-satoshi
                ml-[150px]
                max-md:ml-0
                max-md:text-[24px]
              ">
                Sudipto Mitra
              </h2>

              <p className="
                text-white
                text-[24px]
                leading-[36px]
                font-[500]
                font-satoshi
                max-w-[820px]
                ml-[150px]
                max-md:ml-0
                max-md:text-[18px]
                max-md:leading-[30px]
                max-md:text-left
              ">
                Sudipto Mitra is a senior transformation and growth leader with
                over 20 years of experience helping enterprises navigate
                large-scale change.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="
          mt-36
          rounded-lg
          px-20
          py-14
          bg-[url('/blue-bg.png')]
          bg-cover
          bg-center
          relative
          overflow-hidden
          max-md:px-6
          max-md:py-10
          max-md:mt-24
        ">
          <div className="absolute inset-0 bg-[#1C49D8]/80 rounded-lg"></div>

          <div className="relative z-10 max-md:text-center">
            <h3 className="
              text-[#00FFFF]
              text-[30px]
              font-[900]
              mb-6
              font-satoshi
              ml-[60px]
              max-md:ml-0
              max-md:text-[24px]
            ">
              Additional Expert Perspectives
            </h3>

            <p className="
              text-white
              text-[22px]
              leading-[32px]
              font-satoshi
              max-w-[900px]
              ml-[60px]
              max-md:ml-0
              max-md:text-[18px]
              max-md:leading-[28px]
            ">
              Invited experts from leading consulting and enterprise learning
              organizations will contribute short perspectives, offering insight
              into how large organizations are evolving skills and leadership
              models in the AI era.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
