const cards = [
  {
    title: "For Users",
    image: "/home/whyprofuel/box1.png",
    copy: [
      "Instant Access To",
      "Protein Shakes",
      "Without Carrying",
      "Powder, Bottles, Or",
      "Waiting In Queues.",
    ],
    offset: "lg:mt-[40px]",
  },
  {
    title: "For Businesses",
    image: "/home/whyprofuel/box2.png",
    copy: [
      "A Modern Wellness-",
      "Tech Solution That",
      "Adds Value To Your",
      "Space And Creates A",
      "New Revenue",
      "Opportunity.",
    ],
    offset: "lg:mt-0",
  },
];

const WhyProFuel = () => {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white">
      <div className="relative mx-auto min-h-[860px] w-full max-w-[1240px] px-4 pt-[42px] sm:px-6 lg:px-0">
        <div className="flex flex-col items-center py-20">
          <button className="rounded-[18px] border border-[#B8FF37]/85 bg-black px-[24px] py-[14px] text-[22px] font-bold tracking-[-0.045em] text-white shadow-[0_0_0_1px_rgba(184,255,55,0.04)]">
            Why ProFuel?
          </button>

          <p className="mt-[30px] text-center text-[17px] font-medium uppercase tracking-[-0.02em] text-[#B8FF37]">
            Designed For Users. Built For Businesses.
          </p>
        </div>

        <div className="relative mt-[48px] min-h-[734px]">
          <div className="absolute -bottom-[100px] left-[1.2vw] z-20 w-[44vw] max-w-[610px] min-w-[470px]">
            <img
              src="/home/whyprofuel/robotwithcup.png"
              alt="ProFuel robot"
              className="block w-full object-contain"
            />
          </div>

          <div className="absolute right-[1.2vw] top-[34px] z-30 w-[47vw] max-w-[585px] min-w-[470px]">
            <div className="flex items-start justify-start gap-[14px] pl-[42px]">
              {cards.map((card) => (
                <article
                  key={card.title}
                  className={`w-[132px] shrink-0 border border-white/38 bg-[#070707] px-[10px] pb-[10px] pt-[11px] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] ${card.offset}`}
                >
                  <div className="mx-auto w-fit rounded-full border border-[#B8FF37]/80 px-[10px] py-[4px] text-[8px] font-bold uppercase leading-none tracking-[0.01em] text-[#B8FF37]">
                    {card.title}
                  </div>

                  <div className="mt-[12px] min-h-[86px] text-center text-[8.9px] font-semibold leading-[1.38] text-white">
                    {card.copy.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </div>

                  <img
                    src={card.image}
                    alt={card.title}
                    className="mt-[10px] h-[140px] w-full object-cover"
                  />
                </article>
                ))}
              </div>

            <div className="mt-[30px] pl-[28px]">
              <h2 className="text-left text-[4.55rem] font-extrabold leading-[0.95] tracking-[-0.07em] text-[#65784A]">
                <span className="block">Energy.</span>
                <span className="mt-[10px] block">Anytime.</span>
                <span className="mt-[10px] block">Anywhere.</span>
              </h2>

              <button className="mt-[28px] h-[44px] min-w-[302px] rounded-full bg-[#B8FF37] px-[26px] text-[13px] font-extrabold uppercase tracking-[-0.02em] text-black">
                Bring ProFuel To Your Space
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[36px] w-full bg-[#f5f1f1]" />
    </section>
  );
};

export default WhyProFuel;
