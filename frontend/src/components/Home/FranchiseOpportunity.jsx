const FranchiseOpportunity = () => {
  return (
    <section className="overflow-hidden bg-[#f5f2f1] text-black">
      <div className="relative mx-auto flex min-h-[632px] w-[88vw] max-w-full items-stretch px-[22px] sm:px-[28px] lg:px-0">
        <div className="flex w-full flex-col px-[16px] pb-[56px] pt-[28px] sm:px-[28px] lg:w-[68%] lg:px-0 lg:pb-[68px] lg:pl-[24px] lg:pt-[80px]">
          <div className="w-fit rounded-[11px] bg-[#dddddd] px-[17px] py-[12px]">
            <span className="text-[18px] font-medium uppercase leading-none tracking-[-0.03em] text-[#111111] sm:text-[20px] lg:text-[21px] xl:text-[22px]">
              Franchise & Placement Opportunities
            </span>
          </div>

          <h2 className="mt-[52px] max-w-[670px] text-[31px] font-extrabold uppercase leading-[1.34] tracking-[-0.047em] text-[#111111] sm:text-[36px] lg:text-[38px] xl:text-[36px]">
            Want ProFuel At Your Gym, Office,
            <br />
            Campus, Or Commercial Space?
          </h2>

          <p className="mt-[50px] max-w-[565px] text-[15px] font-medium leading-[1.58] tracking-[-0.022em] text-[#1f1f1f] lg:text-[16px]">
            ProFuel Is Open For Partnerships, Rentals, And Franchise
            <br />
            Opportunities For High-Potential Locations.
            <br />
            If Your Space Has The Right Audience, ProFuel Can Help You
            <br />
            Offer A Premium Wellness Experience With Strong Business
            <br />
            Potential.
          </p>

          <button className="mt-[60px] h-[52px] w-fit rounded-[8px] bg-[#9fdd27] px-[27px] text-[16px] font-extrabold tracking-[-0.03em] text-black shadow-[0_10px_20px_rgba(159,221,39,0.12)] lg:text-[17px]">
            Explore Franchise Options
          </button>
        </div>

        <div className="relative hidden lg:block lg:w-[32%]">
          <img
            src="/home/franchise/rightbg.png"
            alt="ProFuel vending machine"
            className="absolute bottom-0 right-0 h-[92%] w-auto max-w-none object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default FranchiseOpportunity;
