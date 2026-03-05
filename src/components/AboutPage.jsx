import { FaCode, FaPaintBrush, FaRocket, FaChartLine, FaExchangeAlt, FaHeadset } from "react-icons/fa";

export default function AboutPage() {
  const services = [
    {
      title: "Website Development",
      description: "Need a professional website for your business or brand? I build modern, responsive, and fast websites with clean UI and user-focused structure.",
      icon: FaPaintBrush,
    },
    {
      title: "Fullstack Application Development",
      description: "I develop complete web applications with frontend and backend integration, including APIs, database workflows, and scalable architecture.",
      icon: FaCode,
    },
    {
      title: "Custom Shopify Theme Development",
      description: "I build custom Shopify themes from scratch that match your brand and provide a high-converting storefront experience.",
      icon: FaRocket,
    },
    {
      title: "Shopify Store Customization",
      description: "Already have a theme? I can customize layouts, sections, and features based on your requirements to improve store UX and performance.",
      icon: FaChartLine,
    },
    {
      title: "Speed Optimization & SEO",
      description: "I optimize website and Shopify store speed, structure, and technical SEO to improve user experience and ranking performance.",
      icon: FaExchangeAlt,
    },
    {
      title: "Maintenance & Support",
      description: "I provide reliable long-term support for websites, fullstack apps, and Shopify stores including fixes, updates, and feature improvements.",
      icon: FaHeadset,
    },
  ];

  return (
    <main className="bg-gray-50">
      <section className="pt-8 pb-14 md:py-14 lg:py-18 w-[90%] max-w-6xl mx-auto">
        <div className="mb-10 lg:mb-14">
          <p className="inline-flex rounded-xs bg-teal-100 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            <span className="mt-1">Hi, I'm Bhanu Dova</span>
          </p>

          <h1 className="main-title-size font-extrabold text-zinc-800 mt-4 leading-tight max-w-4xl">
            I Build Websites, Fullstack Apps,
            <br />
            and Shopify Stores That Grow Businesses
          </h1>

          <p className="mt-5 text-sm md:text-base leading-relaxed text-zinc-600 max-w-3xl">
            I am a professional <strong>Website Developer</strong>, <strong>Full Stack Developer</strong>, and <strong>Shopify Theme Developer</strong>. I help businesses build modern websites, scalable web applications, and high-performing Shopify stores with clean code and practical solutions.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
            <h2 className="text-xl md:text-2xl font-bold text-zinc-800 border-b border-zinc-200 pb-4 mb-8">How I Can Help You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services.map((service, index) => (
                <article 
                  key={index} 
                  className="group relative overflow-hidden rounded-md border-2 border-zinc-200 bg-white p-7 md:p-9 shadow-sm transition-all duration-300 hover:border-teal-500 hover:shadow-xl hover:-translate-y-1.5"
                >
                  <div className="relative z-10">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                      <service.icon className="text-xl" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-zinc-800 mb-3 group-hover:text-teal-700 transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="text-sm md:text-[14.5px] text-zinc-500 leading-relaxed font-medium">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
        </div>

        <div className="mt-12 md:mt-16 rounded-xs bg-zinc-800 p-8 md:p-10 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to grow your digital business?</h2>
            <p className="text-zinc-300 max-w-2xl mx-auto mb-8">
                Let&apos;s discuss how I can help with website development, fullstack solutions, and Shopify store growth.
            </p>
            <a href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xs text-zinc-900 bg-white hover:bg-gray-100 transition-colors">
                Contact Me Now
            </a>
        </div>

      </section>
    </main>
  );
}
