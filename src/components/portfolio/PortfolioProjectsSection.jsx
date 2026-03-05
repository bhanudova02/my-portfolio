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
    <div className="container-fluid mx-auto py-20" id="project">
      <div>
        <div className="text-center">
          <p className="text-base md:text-lg">Browse My Recent</p>
          <h1 className="text-xl md:text-3xl font-bold">Projects</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-6 px-2 md:px-0">
          {projectData.map((project) => (
            <div key={project.title}>
              <div className="max-w-sm rounded-lg overflow-hidden shadow-lg border project-border">
                <div className="flex justify-center items-center p-4">
                  <img className="w-[20rem] h-[10rem]" src={project.imgSrc} alt={project.title} loading="lazy" />
                </div>
                <div className="px-6 pt-2">
                  <div className="font-bold text-xl md:text-3xl mb-2 text-center">{project.title}</div>
                </div>
                <div className="px-6 pb-2 text-center">
                  <a href={project.link} target="_blank" rel="noreferrer">
                    <span className="inline-block border duration-500 hover:bg-gray-200 rounded-full px-3 py-2 text-sm font-semibold text-gray-700 mr-2 mb-2">
                      Live Demo
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
