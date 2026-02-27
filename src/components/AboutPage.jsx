export default function AboutPage() {
  return (
    <main className="bg-gray-50">
      <section className="pt-8 pb-14 md:py-14 lg:py-18 w-[90%] max-w-6xl mx-auto">
        <div className="mb-10 lg:mb-14">
          <p className="inline-flex rounded-xs bg-teal-100 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            <span className="mt-1">Hi, I'm Bhanu Dova</span>
          </p>

          <h1 className="main-title-size font-extrabold text-zinc-800 mt-4 leading-tight max-w-4xl">
            I Build & Customize Shopify Stores
            <br />
            That Help Your Business Grow
          </h1>

          <p className="mt-5 text-sm md:text-base leading-relaxed text-zinc-600 max-w-3xl">
            I am a professional <strong>Shopify Theme Developer</strong> and <strong>Full Stack Developer</strong>. I help business owners create beautiful, fast, and easy-to-use online stores. Whether you want to start a new store or need to <strong>modify your Shopify theme based on your requirements</strong>, I can make it happen with high-quality work.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 border-b border-zinc-200 pb-4 mb-8">How I Can Help You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            
            {/* Service 1 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Custom Store Design</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                Need a unique look for your brand? I build custom Shopify themes from scratch so your store looks different from the competition and matches your brand perfectly.
                </p>
            </article>

            {/* Service 2 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Modify Existing Themes</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                Already have a theme but want to change something? I can add new features or modify your current layout to work exactly the way you need it to.
                </p>
            </article>

            {/* Service 3 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Faster Loading Speed</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                A slow store makes customers leave. I optimize your store to make it load lightning-fast, providing a better experience for your visitors and helping you get more sales.
                </p>
            </article>

             {/* Service 4 */}
             <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Increase Your Sales</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                I don't just build pretty websites; I build stores that sell. I use proven design strategies to help turn your website visitors into paying customers.
                </p>
            </article>

            {/* Service 5 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Switch to Shopify</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                Moving from another platform like WooCommerce or Magento? I handle the move safely, making sure all your products and customers are moved to Shopify without any issues.
                </p>
            </article>

            {/* Service 6 */}
            <article className="rounded-xs border border-zinc-200 bg-white p-6 md:p-8 flex flex-col h-full hover:border-teal-500 transition-colors">
                <h3 className="text-xl font-bold text-zinc-800 mb-3">Setup & Support</h3>
                <p className="text-sm md:text-[15px] text-zinc-600 leading-relaxed flex-grow">
                I provide ongoing support to keep your store running smoothly. If you have a bug or need a small update, I am always here to help you.
                </p>
            </article>

            </div>
        </div>

        <div className="mt-12 md:mt-16 rounded-xs bg-zinc-800 p-8 md:p-10 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to grow your store?</h2>
            <p className="text-zinc-300 max-w-2xl mx-auto mb-8">
                Let's talk about how I can build a better shopping experience for your customers today.
            </p>
            <a href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xs text-zinc-900 bg-white hover:bg-gray-100 transition-colors">
                Contact Me Now
            </a>
        </div>

      </section>
    </main>
  );
}
