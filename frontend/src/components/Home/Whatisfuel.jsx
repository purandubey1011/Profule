const features = [
  "Automated Dispensing",
  "Multiple Protein Flavours",
  "Hot & Cold Water Options",
  "Smart, Clean, and Fast Experience",
];

const Whatisfuel = () => {
  return (
    <section className="bg-white px-10 py-8 text-black lg:px-44">
      <button className="rounded-2xl bg-[#B8FF37] px-8 py-3 text-xl font-extrabold">
        What is ProFuel?
      </button>

      <div className="mt-16 flex items-start justify-between gap-1">
        <div>
          <h2 className="text-5xl font-medium tracking-tighter">
            India&apos;s next-generation
            <br />
            protein vending experience.
          </h2>

          <div className="mt-14 space-y-6">
            {features.map((item) => (
              <div key={item} className="flex items-center gap-5">
                <span className="grid size-8 place-items-center rounded bg-black text-[#9CFF35]">
                  ●
                </span>

                <p className="text-2xl font-bold tracking-tight">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <img
          src="/home/hero/cup.png"
          alt="ProFuel cup"
          className="-mt-28 w-[32rem] -rotate-6 object-contain "
        />
      </div>
    </section>
  );
};

export default Whatisfuel;