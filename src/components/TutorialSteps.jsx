const tutorialSteps = [
  {
    step: "Step 1",
    title: "Open Any Category Page",
    description: "Start by opening any category from the header Categories dropdown.",
  },
  {
    step: "Step 2",
    title: "Choose A Section Card",
    description: "Pick the prebuilt section card you want to use in your store.",
  },
  {
    step: "Step 3",
    title: "Copy The Liquid Code",
    description: "Inside the modal, click Copy Code to copy the full section code.",
  },
  {
    step: "Step 4",
    title: "Copy File Name",
    description: "Use the file name copy option so you can keep the same section file name.",
  },
  {
    step: "Step 5",
    title: "Paste In Shopify Theme",
    description: "Create a section file in your Shopify theme and paste the copied code.",
  },
  {
    step: "Step 6",
    title: "Save And Add Section",
    description: "Save the file and add that section from the Shopify theme customizer.",
  },
];

export default function TutorialSteps({ showHeading = true }) {
  return (
    <section className="bg-gray-50 border-b border-gray-200">
      <div className="py-12 md:py-16 w-[90%] max-w-6xl mx-auto space-y-10">
        <div className={showHeading ? "text-center" : "hidden"}>
          <h2 className="text-[26px] font-bold text-gray-700">Using Prebuilt Liquid Sections</h2>
          <p className="text-sm text-gray-500 mt-2">Simple 6-step tutorial</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutorialSteps.map((item, index) => (
            <article
              key={item.step}
              className="relative bg-white border border-gray-200 rounded-xl p-5 md:p-6 space-y-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-white text-sm font-bold">
                  {index + 1}
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                  {item.step}
                </span>
              </div>

              <div className="h-32 rounded-lg border border-dashed border-gray-300 bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
                <span className="text-xs text-gray-500 tracking-wide">Image Placeholder</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-base md:text-lg font-bold text-zinc-700">{item.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{item.description}</p>
              </div>

              {index < tutorialSteps.length - 1 && (
                <div className="hidden md:block absolute top-12 -right-4 z-10 text-teal-400 font-bold">
                  →
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
