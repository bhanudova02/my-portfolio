import { SlBadge } from "react-icons/sl";
import { GiGraduateCap } from "react-icons/gi";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { IoShareSocialSharp } from "react-icons/io5";

export default function PortfolioAboutSection() {
  return (
    <section id="about" className="bg-white py-18 md:py-22">
      <div className="container-fluid mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-teal-700">About Me</p>
          <h2 className="mt-3 font-black text-2xl md:text-4xl text-zinc-900">Build Better Digital Experiences</h2>
          <p className="mt-4 text-zinc-600 leading-7">
            I help teams turn ideas into polished web products with modern frontend architecture and thoughtful UI.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 xl:grid-cols-[1.25fr_1fr] gap-8">
          <div className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-6 md:p-8 shadow-sm">
            <p className="leading-8 text-zinc-700 text-base md:text-lg">
              Hello there! I&apos;m <b>Mr.Bhanu</b>, a passionate web developer focused on creating reliable,
              high-performing, and user-friendly websites. I specialize in HTML, CSS, JavaScript, TypeScript,
              Bootstrap, Tailwind CSS, React.js, and Next.js to deliver scalable frontend solutions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition hover:border-zinc-500 hover:text-zinc-900"
              >
                Hire Me
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4">
            <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                <SlBadge size={20} />
              </span>
              <h3 className="mt-4 font-bold text-lg text-zinc-900">Experience</h3>
              <p className="mt-1 text-zinc-600 text-sm">Frontend Development</p>
            </article>

            <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-700">
                <GiGraduateCap size={20} />
              </span>
              <h3 className="mt-4 font-bold text-lg text-zinc-900">Education</h3>
              <p className="mt-1 text-zinc-600 text-sm">B.A Bachelor of Arts Degree</p>
            </article>

            <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-800">
                <IoShareSocialSharp size={20} />
              </span>
              <h3 className="mt-4 font-bold text-lg text-zinc-900">Social Media</h3>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href="https://github.com/bhanudova02"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition hover:bg-zinc-900 hover:text-white"
                >
                  <FaGithub className="text-xl" />
                </a>
                <a
                  href="https://www.linkedin.com/in/bhanu-dova-7b0295371"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition hover:bg-zinc-900 hover:text-white"
                >
                  <FaLinkedin className="text-xl" />
                </a>
                <a
                  href="https://www.instagram.com/mr._bhanu_03/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition hover:bg-zinc-900 hover:text-white"
                >
                  <FaInstagram className="text-xl" />
                </a>
                <a
                  href="https://wa.me/+916302715653"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition hover:bg-zinc-900 hover:text-white"
                >
                  <FaWhatsapp className="text-xl" />
                </a>
              </div>
            </article>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 md:p-6">
          <p className="leading-8 text-zinc-700 text-base md:text-lg">
            I am committed to production-ready UI standards, performance-focused implementation, and clean code
            practices so your product stays easy to scale and maintain.
          </p>
        </div>
      </div>
    </section>
  );
}
