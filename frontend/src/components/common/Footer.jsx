const socialIcons = [
  {
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.3" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10" fill="currentColor">
        <path d="M13.6 21v-7.7h2.6l.4-3h-3v-1.9c0-.9.2-1.5 1.5-1.5h1.6V4.2c-.3 0-1.2-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.2H8v3h2.3V21h3.3Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10" fill="currentColor">
        <path d="M21.1 7.3a2.9 2.9 0 0 0-2-2C17.3 4.8 12 4.8 12 4.8s-5.3 0-7.1.5a2.9 2.9 0 0 0-2 2A30.6 30.6 0 0 0 2.4 12c0 1.6.2 3.2.5 4.7a2.9 2.9 0 0 0 2 2c1.8.5 7.1.5 7.1.5s5.3 0 7.1-.5a2.9 2.9 0 0 0 2-2c.3-1.5.5-3.1.5-4.7s-.2-3.2-.5-4.7ZM10.3 15.5V8.5l5.6 3.5-5.6 3.5Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10" fill="currentColor">
        <path d="M5.4 8.5H2.1V21h3.3V8.5ZM3.8 7.1A1.9 1.9 0 1 0 3.8 3.3a1.9 1.9 0 0 0 0 3.8ZM21.2 21v-6.8c0-3.7-2-5.5-4.8-5.5-2.2 0-3.2 1.2-3.8 2v-1.7H9.3c0 1.1 0 12 0 12h3.3v-6.7c0-.4 0-.8.2-1.1.4-.8 1.2-1.7 2.6-1.7 1.8 0 2.6 1.4 2.6 3.4V21h3.2Z" />
      </svg>
    ),
  },
];

const contactItems = [
  {
    label: "Hello@Profuel.In",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" />
        <path d="M4.8 7.2 12 12.8l7.2-5.6" />
      </svg>
    ),
  },
  {
    label: "India",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M12 2.8a6 6 0 0 0-6 6c0 4.1 6 12.4 6 12.4s6-8.3 6-12.4a6 6 0 0 0-6-6Zm0 8.3a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Z" />
      </svg>
    ),
  },
  {
    label: "91**********",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M18.6 14.5c-1 .9-2 1.8-3 2.7-.4.4-1 .5-1.5.3-1.3-.5-2.5-1.3-3.6-2.3a18 18 0 0 1-3.8-4.8c-.5-.9-.9-1.8-1.2-2.8-.2-.5 0-1.1.3-1.5.8-.9 1.7-1.9 2.6-2.8.5-.5 1.2-.6 1.8-.2l2.2 1.5c.6.4.8 1.2.5 1.8l-1 2c-.2.4-.2.8 0 1.1.7 1.3 1.7 2.4 3 3.4.3.2.7.2 1 0l2-1c.7-.3 1.4-.1 1.8.5l1.5 2.2c.4.6.3 1.3-.2 1.9Z" />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="border-t border-white/50">
        <div className="mx-auto flex w-[88vw] max-w-[1143px] flex-col gap-14 px-[18px] py-[54px] sm:px-[28px] lg:flex-row lg:justify-between lg:gap-10 lg:px-0">
          <div className="max-w-[360px]">
            <img
              src="/home/hero/profuel-logo.png"
              alt="Profuel"
              className="w-[230px] object-contain"
            />

            <p className="mt-[34px] max-w-[310px] text-[28px] font-medium leading-[1.35] tracking-[-0.04em] text-white">
              The Future Of Protein
              <br />
              Is Automated.
            </p>

            <div className="mt-[28px] flex items-center gap-5 text-white">
              {socialIcons.map((item) => (
                <a key={item.label} href="#" aria-label={item.label} className="transition duration-200 hover:text-[#B8FF37]">
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:pt-[6px]">
            <h3 className="text-[28px] font-medium tracking-[-0.04em] text-white">
              Quick Links
            </h3>

            <div className="mt-[34px] flex flex-col gap-[24px] text-[21px] font-medium tracking-[-0.03em] text-white">
              <a href="#">Home</a>
              <a href="#">Franchise</a>
              <a href="#">Contact Us</a>
            </div>
          </div>

          <div className="lg:pt-[6px]">
            <h3 className="text-[28px] font-medium tracking-[-0.04em] text-white">
              Contact Us
            </h3>

            <div className="mt-[34px] flex flex-col gap-[24px]">
              {contactItems.map((item) => (
                <div key={item.label} className="flex items-center gap-5 text-[21px] font-medium tracking-[-0.03em] text-white">
                  <span className="shrink-0">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/50 py-[28px] text-center">
        <p className="text-[18px] font-medium tracking-[-0.03em] text-white">
          © 2026 profuel. all rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
