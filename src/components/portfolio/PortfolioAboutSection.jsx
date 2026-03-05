import { SlBadge } from "react-icons/sl";
import { GiGraduateCap } from "react-icons/gi";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { IoShareSocialSharp } from "react-icons/io5";

export default function PortfolioAboutSection() {
  const socialLinks = [
    { href: "https://github.com/bhanudova02", icon: FaGithub, label: "GitHub" },
    { href: "https://www.linkedin.com/in/bhanu-dova-7b0295371", icon: FaLinkedin, label: "LinkedIn" },
    { href: "https://www.instagram.com/mr._bhanu_03/", icon: FaInstagram, label: "Instagram" },
    { href: "https://wa.me/+916302715653", icon: FaWhatsapp, label: "WhatsApp" },
  ];

  return (
    <section id="about" className="bg-[radial-gradient(circle_at_top_left,_#ecfeff,_#ffffff_40%)] py-18 md:py-22">
      <div className="container-fluid mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-1 text-xs md:text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            About Me
          </p>
          <h2 className="mt-4 font-black text-2xl md:text-4xl text-zinc-900">Build Better Digital Experiences</h2>
          <p className="mt-4 text-zinc-600 leading-7 max-w-xl mx-auto">
            I help teams turn ideas into polished web products with modern frontend architecture and thoughtful UI.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 xl:grid-cols-[1.25fr_1fr] gap-6 md:gap-8">
          <article className="rounded-3xl border border-zinc-200 bg-white p-6 md:p-8 shadow-md shadow-zinc-200/40">
            <h3 className="text-lg md:text-xl font-bold text-zinc-900">Frontend Developer</h3>
            <p className="mt-4 leading-8 text-zinc-700 text-base md:text-lg">
              Hello there! I&apos;m <b>Mr.Bhanu</b>, a passionate web developer focused on creating reliable,
              high-performing, and user-friendly websites. I specialize in HTML, CSS, JavaScript, TypeScript,
              Bootstrap, Tailwind CSS, React.js, and Next.js to deliver scalable frontend solutions.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                <p className="text-xl font-black text-zinc-900">30+</p>
                <p className="text-xs text-zinc-600 mt-1">Projects Delivered</p>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                <p className="text-xl font-black text-zinc-900">3+</p>
                <p className="text-xs text-zinc-600 mt-1">Years Experience</p>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                <p className="text-xl font-black text-zinc-900">100%</p>
                <p className="text-xs text-zinc-600 mt-1">Responsive UI</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700"
              >
                Let&apos;s Work Together
              </a>
              <a
                href="#project"
                className="inline-flex items-center rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition hover:border-zinc-500 hover:text-zinc-900"
              >
                See Projects
              </a>
            </div>
          </article>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4">
            <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-4 ring-teal-100/70">
                <SlBadge size={20} />
              </span>
              <h3 className="mt-4 font-bold text-lg text-zinc-900">Experience</h3>
              <p className="mt-1 text-zinc-600 text-sm">Frontend Development</p>
            </article>

            <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 ring-4 ring-indigo-100/70">
                <GiGraduateCap size={20} />
              </span>
              <h3 className="mt-4 font-bold text-lg text-zinc-900">Education</h3>
              <p className="mt-1 text-zinc-600 text-sm">B.A Bachelor of Arts Degree</p>
            </article>

            <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-800 ring-4 ring-zinc-100">
                <IoShareSocialSharp size={20} />
              </span>
              <h3 className="mt-4 font-bold text-lg text-zinc-900">Social Media</h3>
              <div className="mt-3 flex flex-wrap gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white"
                  >
                    <item.icon className="text-xl" />
                  </a>
                ))}
              </div>
            </article>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white/90 p-5 md:p-6 shadow-sm">
          <p className="leading-8 text-zinc-700 text-base md:text-lg">
            I am committed to production-ready UI standards, performance-focused implementation, and clean code
            practices so your product stays easy to scale and maintain.
          </p>
        </div>
      </div>
    </section>
  );
}
