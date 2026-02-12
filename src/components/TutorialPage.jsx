import TutorialVideoSection from "./TutorialVideoSection";

export default function TutorialPage() {
  return (
    <main className="bg-gray-50">
      <section className="border-b border-gray-200 bg-[radial-gradient(circle_at_top,rgba(20,184,166,0.12),transparent_55%)]">
        <div className="py-16 md:py-20 w-[90%] max-w-6xl mx-auto text-center">
          <p className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            <span className="mt-1">Tutorials</span>
          </p>
          <h1 className="text-[27px] sm:text-3xl lg:text-4xl font-extrabold text-zinc-800 mt-5">Using Prebuilt Liquid Sections</h1>
          <p className="mt-4 text-sm md:text-base text-zinc-600 max-w-2xl mx-auto">
            Use this 6-step flow to open a category, copy section code, and add it in your Shopify theme.
          </p>
        </div>
      </section>
      <TutorialVideoSection />
    </main>
  );
}
