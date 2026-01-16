export default function RsvpSection() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-[1100px] mx-auto px-6">

        {/* RSVP FORM */}
        <div
          className="
            flex flex-row items-center justify-start gap-6
            mb-20 mt-24 w-full
            max-md:flex-col
            max-md:items-stretch
            max-md:gap-4
          "
        >
          {/* Input */}
          <div
            className="max-md:w-full"
            style={{
              width: "700px",
              height: "65px",
              borderRadius: "8px",
              backgroundColor: "#F5F5F5",
              display: "flex",
              alignItems: "center",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
              flexShrink: 0,
            }}
          >
            <span
              className="text-gray-600 text-4xl flex-shrink-0"
              style={{ marginLeft: "20px", marginRight: "16px" }}
            >
              ✉
            </span>

            <input
              type="email"
              placeholder="Enter your work email to confirm your attendance"
              className="
                w-full
                text-lg
                outline-none
                placeholder:text-gray-700
                placeholder:text-lg
                py-4
                bg-transparent
                border-none
              "
            />
          </div>

          {/* Button */}
          <button
            className="
              hover:opacity-90
              max-md:w-full
            "
            style={{
              width: "200px",
              height: "65px",
              borderRadius: "8px",
              background:
                "linear-gradient(90deg, rgba(245, 171, 64, 0.9) 0%, #F5AB40 100%)",
              fontFamily:
                "'Satoshi', 'Inter', system-ui, -apple-system, sans-serif",
              fontWeight: 500,
              fontSize: "25px",
              color: "#FFFFFF",
              border: "none",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            RSVP Now
          </button>
        </div>

        {/* Paragraph */}
        <p
          className="max-md:w-full max-md:text-[18px] max-md:leading-[1.6]"
          style={{
            width: "1240px",
            fontFamily:
              "'Satoshi', 'Inter', system-ui, -apple-system, sans-serif",
            fontWeight: 500,
            fontSize: "27px",
            lineHeight: "39px",
            color: "#000000",
            marginBottom: "24px",
          }}
        >
          AI is accelerating change across every operational layer. Roles are
          shifting. Leadership models are collapsing and reforming. Frontline
          and mid-level managers will soon lead teams of people and intelligent
          agents.
        </p>

        {/* Sub text */}
        <p
          className="max-md:w-full max-md:text-[18px] max-md:leading-[1.6]"
          style={{
            width: "1240px",
            fontFamily:
              "'Satoshi', 'Inter', system-ui, -apple-system, sans-serif",
            fontWeight: 500,
            fontSize: "27px",
            lineHeight: "39px",
            color: "#000000",
            marginBottom: "40px",
          }}
        >
          But even the most advanced enterprises are asking the same question:
        </p>

        {/* Highlighted Question */}
        <h2 className="
          text-center font-extrabold text-[36px] leading-[1.4] text-black mb-10
          max-md:text-[24px]
        ">
          Which capabilities will matter most,
          <br />
          and how do we build them at scale?
        </h2>

        {/* Footer text */}
        <p className="
          text-[27px] leading-[1.7] text-[#1A1A1A] max-w-[980px]
          max-md:text-[18px] max-md:leading-[1.6]
        ">
          This invite-only roundtable gathers CHROs, CLOs, and enterprise
          workforce leaders for a candid, senior-level discussion on what’s
          coming next.
        </p>

      </div>
    </section>
  );
}
