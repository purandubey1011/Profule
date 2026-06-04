const MadeForPlaces = () => {
  return (
    <section className="overflow-x-clip bg-black px-6 pb-24 pt-16 text-white sm:px-10 lg:px-[5.2vw] lg:pb-28 lg:pt-20">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center">
        <p className="text-center text-[1.15rem] font-bold uppercase leading-none tracking-[-0.03em] text-[#D2FF6A] sm:text-[1.45rem]">
          Made For Places
        </p>

        <h2 className="mt-6 text-center text-[2.7rem] font-extrabold uppercase leading-[0.92] tracking-[-0.07em] text-white sm:text-[4rem] lg:text-[5.4rem]">
          <span>Where </span>
          <span className="text-transparent [text-stroke:1.5px_#B8FF37] [-webkit-text-stroke:1.5px_#B8FF37]">
            Energy
          </span>
          <span> Matters</span>
        </h2>

        <div className="mt-14 flex w-full flex-col items-center gap-8 lg:mt-16 lg:flex-row lg:items-center lg:justify-center lg:gap-12">
          <div className="w-full max-w-[265px] overflow-hidden rounded-[34px] bg-[#111111] opacity-58 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] lg:max-w-[280px]">
            <img
              src="/home/madeforplaces/img1.png"
              alt="ProFuel machine in campus space"
              className="block h-[330px] w-full object-cover lg:h-[370px]"
            />
          </div>

          <div className="relative w-full max-w-[360px] rounded-[34px] border border-white/80 bg-[#111111] shadow-[0_0_45px_rgba(184,255,55,0.32)] lg:max-w-[410px]">
            <div className="pointer-events-none absolute inset-[-10px] -z-10 rounded-[42px] bg-[#B8FF37]/18 blur-[28px]" />
            <img
              src="/home/madeforplaces/img2.png"
              alt="ProFuel machine in gym space"
              className="block h-[420px] w-full rounded-[34px] object-cover lg:h-[500px]"
            />
          </div>

          <div className="w-full max-w-[265px] overflow-hidden rounded-[34px] bg-[#111111] opacity-58 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] lg:max-w-[280px]">
            <img
              src="/home/madeforplaces/img3.png"
              alt="ProFuel machine in office space"
              className="block h-[330px] w-full object-cover lg:h-[370px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MadeForPlaces;
