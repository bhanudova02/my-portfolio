import { useState } from "react"

export default function BlogPostPage({ post }) {
  const [stepImageIndex, setStepImageIndex] = useState({})

  const renderStepDescription = (text) => (
    <p
      className="text-zinc-700 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: text }}
    />
  )

  const handleStepImageChange = (stepKey, totalImages, direction) => {
    setStepImageIndex((prev) => {
      const current = prev[stepKey] ?? 0
      const next =
        direction === "next"
          ? (current + 1) % totalImages
          : (current - 1 + totalImages) % totalImages

      return { ...prev, [stepKey]: next }
    })
  }

  return (
    <main className="bg-gray-50">
      <section>
        <div className="pt-10 md:pt-12 lg:pt-16 pb-6 w-[90%] max-w-4xl mx-auto">
          <p className="inline-flex rounded-xs bg-teal-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            {post.tag}
          </p>
          <h1 className="main-title-size font-extrabold text-zinc-800 mt-4 leading-tight">{post.title}</h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-zinc-500">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <p className="my-5 text-base text-zinc-600 leading-relaxed">{post.excerpt}</p>
          <div>
            <img src={post.logo} alt={post.title} className="w-56" />
          </div>
        </div>
      </section>

      <section>
        <div className="pb-16 md:pb-20 w-[90%] max-w-4xl mx-auto">
          <article className="bg-white rounded-xs border border-gray-200 p-6 md:p-8 space-y-8">
            {post.steps.map((step, index) => (
              <div key={`${post.slug}-step-${index}`} className="space-y-2">
                <h2 className="text-xl font-semibold text-zinc-800">{step.title}</h2>
                <div className="text-sm space-y-1.5">
                  {step.subTitle && <h3 className="text-lg font-medium text-zinc-700">{step.subTitle}</h3>}
                  {step.description_one && renderStepDescription(step.description_one)}
                  {step.description_two && renderStepDescription(step.description_two)}
                  {step.description_three && renderStepDescription(step.description_three)}
                  {step.description_four && renderStepDescription(step.description_four)}
                  {step.description_five && renderStepDescription(step.description_five)}
                  {step.description_six && renderStepDescription(step.description_six)}
                  {step.description_seven && renderStepDescription(step.description_seven)}
                  {step.bullets && (
                    <ul className="list-disc pl-5 space-y-1 text-zinc-700">
                      {step.bullets.map((bullet, bulletIndex) => (
                        <li key={`${post.slug}-bullet-${bulletIndex}`}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {(step.setps_img || step.steps_img) && (() => {
                    const stepImages = step.setps_img || step.steps_img || []
                    const stepKey = `${post.slug}-step-${index}`
                    const currentImage = stepImageIndex[stepKey] ?? 0

                    if (stepImages.length === 0) return null

                    return (
                      <div className="mt-4 space-y-3">
                        <div className="space-y-2">
                          <div className="relative">
                            <div className="overflow-hidden rounded-xs border border-gray-200">
                              <img
                                src={stepImages[currentImage]}
                                alt={`Step ${index + 1} Image ${currentImage + 1}`}
                                className="w-full rounded-xs"
                              />
                            </div>
                          </div>
                        </div>
                        {stepImages.length > 1 && (
                          <div className="flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => handleStepImageChange(stepKey, stepImages.length, "prev")}
                              className="rounded-xs border border-gray-200 px-3 py-1.5 text-sm text-zinc-700 hover:bg-gray-100"
                            >
                              Prev
                            </button>
                            <p className="text-sm text-zinc-500">
                              {currentImage + 1} / {stepImages.length}
                            </p>
                            <button
                              type="button"
                              onClick={() => handleStepImageChange(stepKey, stepImages.length, "next")}
                              className="rounded-xs border border-gray-200 px-3 py-1.5 text-sm text-zinc-700 hover:bg-gray-100"
                            >
                              Next
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  })()}

                </div>
              </div>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
