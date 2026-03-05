import { BiSolidBadgeCheck } from "react-icons/bi";

export default function PortfolioExperienceSection() {
  const frontendSkills = [
    "HTML5",
    "CSS3",
    "BootStrap5",
    "TailwindCss",
    "JavaScript",
    "TypeScript",
    "ReactJs18",
    "Next JS",
    "DaisyUi",
  ];
  const backendSkills = ["NodeJs", "Express JS", "MongoDB", "Github"];

  return (
    <section className="bg-gradient-to-b from-[#f8fafc] to-[#eef4f7] py-20 md:py-24">
      <div id="experience" className="container-fluid mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-teal-700">Experience</p>
          <h2 className="mt-3 font-black text-2xl md:text-4xl text-zinc-900">Tech Stack & Working Skills</h2>
          <p className="mt-4 text-zinc-600">
            Tools and technologies I use in real projects for building modern and scalable web products.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-10">
          <article className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-7 shadow-sm">
            <h3 className="text-xl md:text-2xl font-bold text-zinc-900">Frontend Development</h3>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {frontendSkills.map((skill) => (
                <div key={skill} className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                  <p className="font-semibold flex items-center gap-2 text-zinc-800 text-sm md:text-base">
                    <BiSolidBadgeCheck className="text-teal-600" /> {skill}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Experienced</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-7 shadow-sm">
            <h3 className="text-xl md:text-2xl font-bold text-zinc-900">Backend Development</h3>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {backendSkills.map((skill) => (
                <div key={skill} className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                  <p className="font-semibold flex items-center gap-2 text-zinc-800 text-sm md:text-base">
                    <BiSolidBadgeCheck className="text-indigo-600" /> {skill}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Experienced</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
