import { Link } from "react-router-dom";

export default function TutorialVideoSection() {
  const tutorialVideoUrl = "PASTE_YOUTUBE_EMBED_URL_HERE";
  const hasVideoUrl = tutorialVideoUrl.startsWith("http");

  return (
    <section className="bg-gray-50 border-b border-gray-200">
      <div className="py-12 md:py-16 w-[90%] max-w-6xl mx-auto space-y-6">
        <div className="text-center">
          <h2 className="main-title-size font-bold text-gray-700">Watch Full Tutorial Video</h2>
          <p className="text-sm text-gray-500 mt-2">Step-by-step walkthrough for setup and code copy</p>
        </div>

        <div className="rounded-xs border border-gray-200 bg-white p-3 md:p-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-4">
            <div>
              {hasVideoUrl ? (
                <div className="aspect-video w-full overflow-hidden rounded-xs">
                  <iframe
                    src={tutorialVideoUrl}
                    title="Tutorial video"
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="aspect-video w-full rounded-xs bg-gradient-to-br from-gray-900 to-gray-800 text-gray-200 flex items-center justify-center text-sm tracking-wide">
                  Video Placeholder
                </div>
              )}
            </div>

            <div className="rounded-xs border border-gray-200 bg-gray-50 p-4 md:p-5">
              <h3 className="text-lg font-bold text-zinc-700">What This Video Covers</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-600">
                <li>Open any category and choose a prebuilt section card.</li>
                <li>Copy file name and Liquid code from the modal.</li>
                <li>Create section file in Shopify and paste code.</li>
                <li>Save and add the section in Theme Customizer.</li>
              </ul>
              <p className="mt-4 text-sm text-zinc-500">
                Follow these steps once, then repeat the same flow for any section you want to add.
              </p>

              <div className="mt-4  bg-teal-50 rounded-xs px-3 py-2.5">
                <p className="text-sm font-semibold text-teal-700">Want a custom design instead?</p>
                <p className="text-sm text-teal-800 mt-1">
                  Create your own custom design concept, then contact me to build it for your Shopify store.
                </p>
                <Link
                  to="/contact"
                  className="inline-block mt-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 px-3 py-1.5 rounded-xs transition-colors"
                >
                  Create Your Custom Design
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
