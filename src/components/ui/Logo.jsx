import Link from "next/link";

const Logo = () => {
  return (
    <Link
      href="/"
      aria-label="Anik Hossen — home"
      className="group flex items-center gap-2.5"
    >
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-accent to-[#c42c1f] shadow-[0_10px_28px_-10px_rgba(255,79,61,0.8)] transition-transform duration-300 group-hover:rotate-6">
        <span className="font-display text-[24px] italic leading-none text-on-accent">
          a
        </span>
        <span className="absolute -top-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-cream/70" />
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-cream">
        anik<span className="text-accent">.</span>
      </span>
    </Link>
  );
};

export default Logo;
