import { useRef } from "react";
import { MdOutlineKeyboardDoubleArrowDown } from "react-icons/md";

export default function PortfolioHeroSection() {
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (!scrollRef.current) {
      return;
    }

    window.scrollTo({
      top: scrollRef.current.offsetTop,
      behavior: "smooth",
    });
  };

  return (
    <>
      <section className="relative overflow-hidden bg-fixed bg-center bg-cover bg-[url('/bg.jpg')] p-4 md:p-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/65 to-indigo-950/70" />
        <div className="absolute -top-16 right-[-10%] h-64 w-64 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-[-6rem] h-72 w-72 rounded-full bg-sky-400/15 blur-3xl" />

        <div className="container-fluid relative z-[2] min-h-[34rem] md:min-h-[40rem] lg:min-h-[36rem] flex items-center py-14">
          <div className="max-w-3xl text-white">
            <p className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs md:text-sm font-semibold tracking-wide">
              Website, Fullstack & Shopify Developer
            </p>
            <h1 className="mt-4 text-3xl md:text-5xl font-black leading-tight">
              Hello, I&apos;m Mr.Bhanu
            </h1>
            <p className="mt-5 text-base md:text-lg leading-7 md:leading-8 text-slate-100/95 max-w-2xl">
              I provide end-to-end web development services including website development, fullstack application
              development, custom Shopify theme development, Shopify store customization, and advanced feature
              integrations. I build modern, scalable, and high-converting solutions for businesses.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#project"
                className="inline-flex items-center justify-center rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/30 transition hover:bg-teal-900"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl">
              {[
                { value: "3+", label: "Years Experience" },
                { value: "12+", label: "Projects Delivered" },
                { value: "100%", label: "Responsive Design" },
              ].map((item) => (
                <div key={item.label} className="rounded-md border border-white/20 bg-white/10 px-4 py-3">
                  <p className="text-xl font-bold">{item.value}</p>
                  <p className="text-xs text-slate-200">{item.label}</p>
                </div>
              ))}
            </div>

            <button type="button" onClick={handleScroll} className="mt-8 cursor-pointer">
              <MdOutlineKeyboardDoubleArrowDown className="animate-bounce text-5xl p-1 rounded-full border border-white/25 bg-black/30 text-indigo-300" />
            </button>
          </div>
        </div>
      </section>

      <div ref={scrollRef} />
    </>
  );
}
