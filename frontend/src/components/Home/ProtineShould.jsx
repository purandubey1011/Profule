const ProtineShould = () => {
  return (
    <section className="relative mt-10 min-h-[430px] bg-black">
      {/* Floating Image */}
      <img
        src="/home/protine/leftbg.jpg"
        alt=""
        className="absolute -top-34 left-0 z-20 w-[48vw] -rotate-6 rounded-[3rem] shadow-2xl"
      />

      {/* Right Content */}
      <div className="ml-auto w-[48vw] px-16 ">
        <h2 className="text-6xl font-bold uppercase leading-tight tracking-tight">
          <span className="block text-[#B8FF37]">Protein</span>
          <span className="block text-white">Shouldn’t Feel</span>
          <span className="block text-white">Complicated.</span>
        </h2>

        <p className="mt-12 whitespace-nowrap text-sm font-medium text-[#B8FF37]">
          No Waiting <span className="mx-3">|</span>
          No Manual Mixing <span className="mx-3">|</span>
          No Missed Protein <span className="mx-3">|</span>
          Just Tap, Dispense, And Fuel
        </p>
      </div>
    </section>
  );
};

export default ProtineShould;
