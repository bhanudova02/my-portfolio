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
        <div className="pt-10 md:pt-12 lg:pt-16 pb-6 w-[90%] max-w-5xl mx-auto">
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
        <div className="pb-16 md:pb-20 w-[90%] max-w-5xl mx-auto">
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
                  {step.description_eight && renderStepDescription(step.description_eight)}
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
                              className="rounded-xs border-2 border-gray-400 cursor-pointer px-3 py-1.5 text-sm text-zinc-700 hover:bg-gray-100"
                            >
                              Prev
                            </button>
                            <p className="text-sm text-zinc-500">
                              {currentImage + 1} / {stepImages.length}
                            </p>
                            <button
                              type="button"
                              onClick={() => handleStepImageChange(stepKey, stepImages.length, "next")}
                              className="rounded-xs border-2 border-gray-400 cursor-pointer px-3 py-1.5 text-sm text-zinc-700 hover:bg-gray-100"
                            >
                              Next
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  })()}

                  {step.para_setps_img_slider && step.para_setps_img_slider.length > 0 && (() => {
                    const sliderItems = step.para_setps_img_slider || []
                    const sliderKey = `${post.slug}-para-slider-${index}`
                    const currentSlide = stepImageIndex[sliderKey] ?? 0

                    if (sliderItems.length === 0) return null

                    return (
                      <div className="mt-10">
                       
                        {sliderItems[currentSlide]?.image && (
                          <div className="overflow-hidden rounded-xs border-4 border-gray-400">
                            <img
                              src={sliderItems[currentSlide].image}
                              alt={`Step ${index + 1} Slide ${currentSlide + 1}`}
                              className="w-full rounded-xs"
                            />
                          </div>
                        )}
                        {sliderItems[currentSlide]?.paragraph && (
                          <div className="bg-blue-100 p-2 border-4 border-gray-400 border-t-0">
                            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 mb-1">
                              Step-{currentSlide + 1}
                            </p>
                            <p
                              className="text-zinc-700 leading-relaxed text-base font-medium"
                              dangerouslySetInnerHTML={{ __html: sliderItems[currentSlide].paragraph }}
                            />
                          </div>
                        )}
                        {sliderItems.length > 1 && (
                          <div className="flex items-center justify-between gap-3 mt-2">
                            <button
                              type="button"
                              onClick={() => handleStepImageChange(sliderKey, sliderItems.length, "prev")}
                              className="rounded-xs border-2 border-gray-400 cursor-pointer px-3 py-1.5 text-sm text-zinc-700 hover:bg-gray-100"
                            >
                              Prev
                            </button>
                            <p className="text-sm text-zinc-500">
                              {currentSlide + 1} / {sliderItems.length}
                            </p>
                            <button
                              type="button"
                              onClick={() => handleStepImageChange(sliderKey, sliderItems.length, "next")}
                              className="rounded-xs border-2 border-gray-400 cursor-pointer px-3 py-1.5 text-sm text-zinc-700 hover:bg-gray-100"
                            >
                              Next
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  })()}

                  {step.para_setps_img && step.para_setps_img.length > 0 && step.para_setps_img.map((item, paraIndex) => (
                    <div key={`${post.slug}-para-step-${index}-${paraIndex}`} className="mt-10 space-y-1">
                      {item.paragraph && (
                        <p className="text-zinc-700 leading-relaxed text-base bg-blue-100 px-2 w-fit font-semibold py-2" dangerouslySetInnerHTML={{ __html: item.paragraph }} />
                      )}
                      {item.image && (
                        <div className="overflow-hidden rounded-xs border-4 border-gray-200">
                          <img
                            src={item.image}
                            alt={`Step ${index + 1} Image ${paraIndex + 1}`}
                            className="w-full rounded-xs"
                          />
                        </div>
                      )}
                    </div>
                  ))}

                </div>
              </div>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
