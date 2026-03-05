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
      <div className="relative bg-fixed bg-center bg-cover bg-[url('/bg.jpg')]">
        <div className="flex items-center h-[34rem] md:h-[40rem] lg:h-[34rem] container-fluid">
          <div className="absolute top-0 left-0 right-0 bottom-0 h-[34rem] md:h-[40rem] lg:h-[34rem] bg-black/70 z-[2]" />

          <div className="text-white z-[2] mt-0 lg:mt-10 px-2 md:px-0">
            <h3 className="text-base md:text-lg">Hello, I&apos;m</h3>
            <h2 className="text-xl md:text-3xl font-bold">Mr.Bhanu</h2>
            <p className="py-2 md:py-5 text-base md:text-lg leading-7 md:leading-10 lg:leading-10">
              As a front-end developer, I design clean, responsive, and modern websites using HTML, CSS,
              Bootstrap, Tailwind CSS, JavaScript, TypeScript, ReactJS, and Next.js. I offer freelance services
              and support to help businesses and individuals build user-friendly and high-quality web experiences.
            </p>
            <button type="button" onClick={handleScroll} className="mt-6 md:mt-4 lg:mt-2">
              <MdOutlineKeyboardDoubleArrowDown className="animate-bounce bg-black/90 md:bg-black/30 text-5xl p-1 rounded shadow shadow-sky-200 text-indigo-400" />
            </button>
          </div>
        </div>
      </div>

      <div ref={scrollRef} />
    </>
  );
}
