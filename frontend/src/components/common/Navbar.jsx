const Navbar = () => {
  return (
    <nav className="absolute left-0 top-0 z-50 flex w-full items-center justify-between px-[5.6vw] py-[42px]">
      <img
        src="/home/hero/profuel-logo.png"
        alt="Profuel"
        className="w-[96px] object-contain"
      />

      <div className="flex items-center gap-[30px] text-[13px] font-medium">
        <a className="text-[#9DFF00]" href="#">Home</a>
        <a className="text-white" href="#">Franchise</a>
        <a className="text-white" href="#">Contact US</a>

        <button className="rounded-[8px] bg-[#62D934] px-[17px] py-[11px] text-[13px] font-semibold text-white shadow-[0_0_22px_rgba(98,217,52,0.35)]">
          Get Profule
        </button>
      </div>
    </nav>
  );
};

export default Navbar;