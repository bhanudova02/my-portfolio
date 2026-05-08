export default function PortfolioAboutSection() {
  return (
    <section id="about" className="bg-[radial-gradient(circle_at_top_left,_#ecfeff,_#ffffff_40%)] p-4 md:p-0 py-18 md:py-22">
      <div className="container-fluid mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-1 text-xs md:text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            About Me
          </p>
          <h2 className="mt-4 font-black text-2xl md:text-4xl text-zinc-900">Website, Fullstack & Shopify Solutions</h2>
          <p className="mt-4 text-zinc-600 leading-7 max-w-xl mx-auto">
            I help brands and businesses build websites, fullstack applications, and Shopify stores with clean,
            scalable, and performance-focused development.
          </p>
        </div>

        <div className="mt-12">
          <article className="rounded-md border border-zinc-200 bg-white p-6 md:p-8 shadow-md shadow-zinc-200/40">
            <h3 className="text-lg md:text-xl font-bold text-zinc-900">Website, Fullstack & Shopify Developer</h3>
            <p className="mt-4 leading-8 text-zinc-700 text-base md:text-lg">
              Hello there! I&apos;m <b>Mr.Bhanu</b>, a developer focused on building reliable and conversion-driven
              digital experiences. I provide complete services in website development, fullstack application
              development, custom Shopify theme development, Shopify store setup, theme customization, feature
              implementation, and ongoing store support. From landing pages and business websites to custom ecommerce
              storefronts and backend-connected web apps, I deliver solutions that are fast, user-friendly, and built
              for long-term growth.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-md border border-zinc-200 bg-zinc-50 px-4 py-3">
                <p className="text-xl font-black text-zinc-900">12+</p>
                <p className="text-xs text-zinc-600 mt-1">Projects Delivered</p>
              </div>
              <div className="rounded-md border border-zinc-200 bg-zinc-50 px-4 py-3">
                <p className="text-xl font-black text-zinc-900">5+</p>
                <p className="text-xs text-zinc-600 mt-1">Years Experience</p>
              </div>
              <div className="rounded-md border border-zinc-200 bg-zinc-50 px-4 py-3">
                <p className="text-xl font-black text-zinc-900">100%</p>
                <p className="text-xs text-zinc-600 mt-1">Responsive UI</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700"
              >
                Let&apos;s Work Together
              </a>
              <a
                href="#project"
                className="inline-flex items-center rounded-md border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition hover:border-zinc-500 hover:text-zinc-900"
              >
                See Projects
              </a>
            </div>
          </article>
        </div>

      </div>
    </section>
  );
}
