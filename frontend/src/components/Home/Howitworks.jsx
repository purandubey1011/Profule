const cards = [
  {
    step: "Step 01",
    title: "Choose\nYour Protein",
    desc: "Select From Available Flavours And Preferences.",
    img: "/home/howitworks/step1.png",
  },
  {
    step: "Step 02",
    title: "Let ProFuel\nMix It",
    desc: "The Machine Dispenses, Mixes, And Prepares Your Shake Automatically.",
    img: "/home/howitworks/step2.png",
  },
  {
    step: "Step 03",
    title: "Grab & Go",
    desc: "Your Protein Shake Is Ready Instantly In A Premium ProFuel Cup.",
    img: "/home/howitworks/step3.png",
  },
];

const Howitworks = () => {
  return (
    <section className="relative overflow-hidden bg-black pb-20 pt-8">
      {/* Background Lightning */}
      <img
        src="/home/howitworks/bg.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-8 text-center">
        <button className="rounded-xl border border-white/80 px-5 py-2 text-[32px] font-medium text-white">
          How It Works
        </button>

        <h2 className="mt-8 text-[64px] font-bold uppercase leading-[1.05] tracking-tight">
          <span className="text-white">FROM CRAVING TO </span>
          <span className="text-[#B8FF37]">PROTEIN</span>
          <br />
          <span className="text-[#B8FF37]">SHAKE IN SECONDS.</span>
        </h2>

        <div className="mt-14 flex justify-center gap-14">
          {cards.map((card) => (
            <div key={card.step} className="w-[320px]">
              <h3 className="mb-5 text-[24px] font-bold text-[#B8FF37]">
                {card.step}
              </h3>

              <div className="flex h-[165px] items-center justify-between rounded-[24px] border border-white/60 bg-black/60 px-5 backdrop-blur-sm">
                <div className="w-[45%] text-left">
                  <h4 className="whitespace-pre-line text-[18px] font-bold leading-tight text-[#B8FF37]">
                    {card.title}
                  </h4>

                  <p className="mt-2 text-[11px] leading-[1.35] text-white/90">
                    {card.desc}
                  </p>
                </div>

                <div className="flex w-[50%] justify-end">
                  <img
                    src={card.img}
                    alt={card.title}
                    className={`object-contain ${
                      card.step === "Step 01"
                        ? "h-[140px]"
                        : card.step === "Step 02"
                        ? "h-[120px]"
                        : "h-[135px]"
                    }`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-[20px] font-bold text-white">
          Smart. Fast. Consistent. Every Single Time
        </p>
      </div>
    </section>
  );
};

export default Howitworks;
