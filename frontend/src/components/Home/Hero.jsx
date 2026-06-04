const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* green glow */}
      <div className="absolute left-1/2 top-[55%] z-0 h-[500px] w-[1050px] -translate-x-1/2 rounded-full bg-[#76ff03]/45 blur-[150px]" />
      <div className="absolute left-1/2 top-[44%] z-0 h-[380px] w-[620px] -translate-x-1/2 rounded-full bg-[#72ff00]/20 blur-[155px]" />

      {/* big background logo */}
      <img
        src="/home/hero/profuel-logo.png"
        alt=""
        className="pointer-events-none absolute left-1/2 bottom-[0%] z-[1] w-[78vw] -translate-x-1/2 opacity-[0.11]"
      />

      {/* left content */}
      <div className="absolute left-[5.6vw] top-[55%] z-20 w-[360px] -translate-y-[20%]">
        <h1 className="text-[52px] font-black uppercase leading-[0.9] tracking-[-1.5px]">
          <span className="block text-white">Protein.</span>
          <span className="block text-[#8BFF00]">Instantly.</span>
          <span className="block text-white">Anywhere.</span>
        </h1>

        <p className="mt-[30px] text-[17px] font-normal leading-[1.35] text-white/90">
          Fresh protein shakes. Zero waiting.
          <br />
          Powered by automation.
        </p>

        <div className="mt-[18px] flex gap-[16px]">
          <button className="rounded-[8px] bg-[#8BFF00] px-[18px] py-[13px] text-[16px] font-bold text-black shadow-[0_0_30px_rgba(139,255,0,0.35)]">
            Explore Profuel
          </button>

          <button className="rounded-[8px] border border-white bg-black px-[18px] py-[13px] text-[16px] font-bold text-white">
            Partner With Us
          </button>
        </div>
      </div>

      {/* robot */}
      <img
        src="/home/hero/robot.png"
        alt="Profuel Robot"
        className="absolute bottom-[-300px] left-1/2 z-30 w-[550px] -translate-x-1/2 object-contain"
      />

      {/* right content glass card */}
      <div className="absolute right-[6.3vw] top-[73%] z-20 w-[300px] -translate-y-1/2 rounded-[20px] border border-white/25 bg-white/20 px-[18px] py-[28px] backdrop-blur-md">
        <h2 className="text-[25px] font-black uppercase leading-[0.9] tracking-[-0.5px]">
          <span className="block text-white">A Smart Protein</span>
          <span className="block text-[#A3FF2D]">Vending Experience</span>
        </h2>

        <p className="mt-[12px] text-[16px] leading-[1.35] text-white">
          designed for gyms, campuses, offices, studios, and modern
          high-performance spaces.
        </p>
      </div>
      
    </section>
  );
};

export default Hero;
