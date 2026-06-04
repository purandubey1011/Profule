const MovementSection = () => {
  return (
    <section className="relative h-[660px] w-full overflow-x-clip overflow-y-visible bg-black text-white">
      {/* Left Text */}
      <div className="relative z-30 ml-[17vw] pt-20">
        <h2 className="text-[72px] font-bold uppercase leading-[1.08] tracking-tight">
          <span className="block">Not Just A</span>
          <span className="block">Machine.</span>
          <span className="block text-[#B8FF37]">A Movement.</span>
        </h2>

        <p className="mt-10 text-[26px] font-light uppercase leading-snug text-white/85">
          Fuel Better. Live Faster.
          <br />
          Perform Stronger.
        </p>
      </div>

      {/* Machine */}
      <img
        src="/home/machine/machine.png"
        alt="ProFuel machine"
        className="absolute bottom-[0px] right-[7vw] z-40 w-[550px] object-contain"
      />

      {/* White Strip */}
      <div className="absolute bottom-8 left-[-6vw] z-10 w-[115vw] rotate-[-4deg] bg-white py-3">
        <p className="whitespace-nowrap text-2xl font-semibold italic tracking-tight text-gray-300">
          _profuel _profuel _profuel _profuel _profuel _profuel _profuel _profuel _profuel_profuel _profuel _profuel _profuel _profuel _profuel _profuel _profuel _profuel_profuel _profuel _profuel _profuel _profuel _profuel _profuel _profuel _profuel _profuel_profuel _profuel _profuel _profuel _profuel _profuel _profuel _profuel _profuel
        </p>
      </div>

      {/* Green Strip */}
      <div className="absolute bottom-[58px] left-[-6vw] z-20 w-[115vw] rotate-[7deg] bg-[#8DDB20] py-4">
        <p className="whitespace-nowrap text-xl font-medium uppercase tracking-tight text-white">
          ENERGY. ANYTIME. ANYWHERE ENERGY. ANYTIME. ANYWHERE ENERGY. ANYTIME. ANYWHERE ENERGY. ANYTIME. ANYWHEREENERGY. ANYTIME. ANYWHERE ENERGY. ANYTIME. ANYWHERE ENERGY. ANYTIME. ANYWHERE ENERGY. ANYTIME. ANYWHERE
        </p>
      </div>
    </section>
  );
};

export default MovementSection;
