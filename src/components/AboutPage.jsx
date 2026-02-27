export default function AboutPage() {
  return (
    <main className="bg-gray-50">
      <section className="pt-8 pb-14 md:py-14 lg:py-18 w-[90%] max-w-6xl mx-auto">
        <div className="mb-10 lg:mb-14">
          <p className="inline-flex rounded-xs bg-teal-100 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            <span className="mt-1">Hi, I'm Bhanu Dova</span>
          </p>

          <h1 className="main-title-size font-extrabold text-zinc-800 mt-4 leading-tight max-w-4xl">
            I Build Custom Shopify Stores
            <br />
            That Actually Convert
          </h1>

          <p className="mt-5 text-sm md:text-base leading-relaxed text-zinc-600 max-w-3xl">
            My goal is simple: I help merchants and businesses succeed online by building fast, reliable, and user-friendly Shopify storefronts. Whether you are starting from scratch or need to upgrade an old theme, I focus on clean code and design that drives sales.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 border-b border-zinc-200 pb-4 mb-8">What Services I Offer</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            
            {/* Service 1 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Custom Theme Development</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                Need a unique look for your brand? I build custom Shopify themes from the ground up, ensuring your store stands out from the competition and perfectly matches your brand identity.
                </p>
            </article>

            {/* Service 2 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Custom Liquid Sections</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                I create flexible, reusable custom sections using Shopify Liquid. This gives you the power to easily manage and update your store's content without needing to touch the code every time.
                </p>
            </article>

            {/* Service 3 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Store Speed Optimization</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                A slow store costs you sales. I audit and optimize your Shopify store's performance to ensure lightning-fast loading times, better user experience, and improved search engine rankings.
                </p>
            </article>

             {/* Service 4 */}
             <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Conversion Rate Optimization (CRO)</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                I don't just build pretty stores; I build stores that sell. By analyzing user behavior and implementing proven UI/UX strategies, I help turn more of your visitors into paying customers.
                </p>
            </article>

            {/* Service 5 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Migration to Shopify</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                Moving from WooCommerce, Magento, or another platform? I handle the entire migration process smoothly, ensuring your products, customers, and order history are transferred securely to Shopify.
                </p>
            </article>

            {/* Service 6 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Store Maintenance & Support</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                Running a store takes work. I offer ongoing technical support, bug fixing, and regular maintenance to keep your Shopify store running smoothly and securely at all times.
                </p>
            </article>

            </div>
        </div>

        <div className="mt-12 md:mt-16 rounded-xs bg-zinc-800 p-8 md:p-10 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to start your project?</h2>
            <p className="text-zinc-300 max-w-2xl mx-auto mb-8">
                Let's discuss how we can build a better shopping experience for your customers.
            </p>
            <a href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xs text-zinc-900 bg-white hover:bg-gray-100 transition-colors">
                Let's Talk
            </a>
        </div>

      </section>
    </main>
  );
}
