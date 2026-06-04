const spaceCards = [
  {
    title: "AI-AUTOMATED\nEXPERIENCE",
    description:
      "A FULLY AUTOMATED VENDING SYSTEM DESIGNED TO MAKE PROTEIN CONSUMPTION FASTER AND EASIER.",
    icon: "ai",
  },
  {
    title: "MULTIPLE FLAVOUR\nOPTIONS",
    description:
      "OFFER USERS A VARIETY OF PROTEIN FLAVOURS WITHOUT NEEDING MANUAL PREPARATION.",
    icon: "flavour",
  },
  {
    title: "HOT & COLD WATER\nDISPENSING",
    description:
      "BUILT TO SUPPORT BOTH HOT AND COLD PROTEIN SHAKE PREFERENCES.",
    icon: "water",
  },
  {
    title: "AUTOMATIC CUP\nDISPENSER",
    description:
      "PREMIUM PROFEUL CUPS ARE DISPENSED DIRECTLY THROUGH THE MACHINE FOR A SEAMLESS EXPERIENCE.",
    icon: "cup",
  },
  {
    title: "SELF-CLEANING\nSYSTEM",
    description:
      "DESIGNED FOR CLEANER OPERATION AND EASIER MAINTENANCE.",
    icon: "clean",
  },
  {
    title: "CASH & DIGITAL\nPAYMENT SUPPORT",
    description:
      "FLEXIBLE PAYMENT OPTIONS FOR TODAY'S USERS.",
    icon: "payment",
  },
];

const CardIcon = ({ type }) => {
  const commonProps = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "#B8FF37",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "h-14 w-14",
  };

  if (type === "ai") {
    return (
      <svg {...commonProps}>
        <circle cx="32" cy="32" r="24" />
        <path d="M21 39c2.5-5 7-8 11-8s8.5 3 11 8" />
        <circle cx="32" cy="25" r="6" />
        <path d="M24 18l-4-4M40 18l4-4M16 32h-6M54 32h-6M22 48l-4 4M42 48l4 4" />
        <rect x="25" y="10" width="14" height="8" rx="2" />
        <path d="M29 14h6" />
      </svg>
    );
  }

  if (type === "flavour") {
    return (
      <svg {...commonProps}>
        <circle cx="32" cy="32" r="24" />
        <path d="M24 22c0-4 2-7 5-9 2 3 2 6 0 9-1 2-3 3-5 3 0-1 0-2 0-3Z" />
        <path d="M39 20c0-3 2-6 5-8 2 2 2 5 1 8-1 2-3 3-5 3 0-1-1-2-1-3Z" />
        <path d="M18 34c0-3 2-6 5-8 2 2 2 5 1 8-1 2-3 3-5 3 0-1-1-2-1-3Z" />
        <path d="M24 40h16l-2 9H26l-2-9Z" />
        <path d="M28 40v-3a4 4 0 0 1 8 0v3" />
      </svg>
    );
  }

  if (type === "water") {
    return (
      <svg {...commonProps}>
        <circle cx="32" cy="32" r="24" />
        <rect x="21" y="17" width="22" height="30" rx="3" />
        <path d="M29 24h6M29 31h6M29 38h6" />
        <path d="M18 24c0 3-2 5-4 7-2-2-4-4-4-7a4 4 0 1 1 8 0Z" />
        <path d="M54 24c0 3-2 5-4 7-2-2-4-4-4-7a4 4 0 1 1 8 0Z" />
        <path d="M16 42c0 3-2 5-4 7-2-2-4-4-4-7a4 4 0 1 1 8 0Z" />
        <path d="M56 42c0 3-2 5-4 7-2-2-4-4-4-7a4 4 0 1 1 8 0Z" />
      </svg>
    );
  }

  if (type === "cup") {
    return (
      <svg {...commonProps}>
        <circle cx="32" cy="32" r="24" />
        <rect x="24" y="12" width="16" height="34" rx="2" />
        <path d="M28 18h8M28 23h8M28 28h8M28 33h8" />
        <path d="M26 46h12" />
        <path d="M44 28h6v8h-6" />
      </svg>
    );
  }

  if (type === "clean") {
    return (
      <svg {...commonProps}>
        <circle cx="32" cy="32" r="24" />
        <path d="M22 22c0 7 3 13 10 18" />
        <path d="M42 22c0 7-3 13-10 18" />
        <path d="M25 19l-3 3-3-3M42 19l3 3 3-3" />
        <path d="M31 24l2-4 2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1Z" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <circle cx="32" cy="32" r="24" />
      <rect x="23" y="14" width="18" height="34" rx="3" />
      <path d="M28 19h8M32 40h.01" />
      <rect x="19" y="24" width="18" height="12" rx="2" />
      <path d="M37 27h8M41 24v6" />
    </svg>
  );
};

const BuiltForSpaces = () => {
  return (
    <section className="border-t border-white/35 bg-black px-6 pb-24 pt-11 text-white sm:px-10 lg:px-[5.4vw]">
      <div className="mx-auto w-full max-w-[1500px]">
        <p className="text-center text-[18px] font-medium tracking-[-0.02em] text-white/90">
          Built For Modern Spaces
        </p>

        <h2 className="mt-5 text-center text-[2.25rem] font-extrabold uppercase leading-none tracking-[-0.055em] text-[#B8FF37] sm:text-[3.1rem] lg:text-[4rem]">
          A Smarter Way To Serve Protein
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-3">
          {spaceCards.map((card) => (
            <article
              key={card.title}
              className="flex min-h-[255px] flex-col items-center rounded-[18px] border border-white/10 bg-[#393939] px-6 py-7 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
            >
              <CardIcon type={card.icon} />
              <h3 className="mt-5 whitespace-pre-line text-[1.05rem] font-extrabold uppercase leading-[1.05] tracking-[-0.03em] text-[#B8FF37]">
                {card.title}
              </h3>
              <p className="mt-5 text-[10px] font-medium uppercase leading-[1.45] tracking-[0.01em] text-white/88">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuiltForSpaces;
