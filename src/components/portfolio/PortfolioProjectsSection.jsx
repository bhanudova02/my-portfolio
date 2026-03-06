const projectData = [
  {
    imgSrc: "/dazzle_project.png",
    title: "Dazzle Sports Wear",
    link: "https://www.dazzlesportswear.com",
  },
  {
    imgSrc: "/pvr_cabs_img.png",
    title: "PVR CABS",
    link: "https://pvrcabs.com/",
  },
  {
    imgSrc: "/Project_Seveen.png",
    title: "Zetivo",
    link: "https://zetivo.vercel.app/",
  },
  {
    imgSrc: "/Rajesh_seeds.png",
    title: "Seeds Processing",
    link: "https://rajesh-seeds.vercel.app/",
  },
  {
    imgSrc: "/lawyer_project.png",
    title: "Lawyer Portfolio",
    link: "https://lawyer-portfolio-gilt.vercel.app/",
  },
  {
    imgSrc: "/Project_Nine.png",
    title: "Photography",
    link: "https://photography-ruddy.vercel.app/",
  },
  {
    imgSrc: "/project_one.png",
    title: "UI Components",
    link: "https://ui-components-sooty.vercel.app/",
  },
  {
    imgSrc: "/Project_Ten.png",
    title: "BootStrap Template",
    link: "https://ui-tasks.vercel.app/projects/shopper/shopper-template.html",
  },
];

export default function PortfolioProjectsSection() {
  return (
    <section className="bg-white p-4 md:p-0 py-20 md:py-24" id="project">
      <div className="container-fluid mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-teal-700">Portfolio</p>
          <h2 className="mt-3 text-2xl md:text-4xl font-black text-zinc-900">Recent Work</h2>
          <p className="mt-4 text-zinc-600">
            A selection of websites and web applications I built with a focus on UI quality and performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {projectData.map((project) => (
            <article
              key={project.title}
              className="group rounded-md overflow-hidden border border-zinc-200 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative overflow-hidden p-4">
                <img
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={project.imgSrc}
                  alt={project.title}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-80" />
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg md:text-xl text-zinc-900">{project.title}</h3>
                {/* <p className="mt-2 text-sm text-zinc-600">Modern and responsive implementation with production-focused UI.</p> */}
                <div className="mt-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-900 hover:text-white hover:border-zinc-900"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
