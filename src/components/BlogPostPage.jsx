import { useState, useEffect } from "react";

const BlogImageSlider = ({ images, initialIndex = 0 }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isLoading, setIsLoading] = useState(true);

  const total = images.length;

  const handleNext = () => {
    setIsLoading(true);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setIsLoading(true);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    // Preload next image
    const nextIdx = (currentIndex + 1) % total;
    const img = new Image();
    img.src = typeof images[nextIdx] === 'string' ? images[nextIdx] : images[nextIdx].image;
  }, [currentIndex, images, total]);

  const currentItem = images[currentIndex];
  const imageUrl = typeof currentItem === 'string' ? currentItem : currentItem.image;
  const paragraph = typeof currentItem === 'string' ? null : currentItem.paragraph;

  return (
    <div className="mt-6">
      <div className="relative overflow-hidden rounded-xs border-4 border-gray-400">
        {/* Skeleton Loader */}
        {isLoading && (
          <div className="absolute inset-0 z-10 bg-gray-200 animate-pulse flex items-center justify-center">
            <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        <div className="relative h-auto min-h-[200px] bg-gray-100">
          <img
            key={imageUrl}
            src={imageUrl}
            alt={`Slide ${currentIndex + 1}`}
            onLoad={() => setIsLoading(false)}
            className={`w-full h-auto transition-all duration-500 ease-in-out ${
              isLoading ? "opacity-0 scale-95" : "opacity-100 scale-100"
            }`}
          />
        </div>
      </div>

      {paragraph && (
        <div className="bg-blue-100 p-3 border-4 border-gray-400 border-t-0">
          <p
            className="text-zinc-700 leading-relaxed text-base font-semibold"
            dangerouslySetInnerHTML={{ __html: paragraph }}
          />
        </div>
      )}

      {total > 1 && (
        <div className="flex items-center justify-between gap-4 mt-3">
          <button
            type="button"
            onClick={handlePrev}
            className="flex-1 rounded-xs border-2 border-gray-400 cursor-pointer px-4 py-2 text-sm font-bold text-zinc-700 hover:bg-gray-200 transition-colors active:scale-95"
          >
            PREV
          </button>
          <p className="text-sm font-bold text-zinc-500 tabular-nums">
            {currentIndex + 1} / {total}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="flex-1 rounded-xs border-2 border-gray-400 cursor-pointer px-4 py-2 text-sm font-bold text-zinc-700 hover:bg-gray-200 transition-colors active:scale-95"
          >
            NEXT
          </button>
        </div>
      )}
    </div>
  );
};

export default function BlogPostPage({ post, currentLang = "English" }) {
  // Use selected language data, fallback to English
  const isTelugu = currentLang === "Telugu";
  const isHindi = currentLang === "Hindi";
  
  let content = post;
  if (isTelugu && post.telugu) content = post.telugu;
  if (isHindi && post.hindi) content = post.hindi;

  const steps = content.steps || post.steps;

  const renderStepDescription = (text) => (
    <p
      className="text-zinc-700 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: text }}
    />
  )

  return (
    <main className="bg-gray-50 font-sans">
      <section>
        <div className="pt-10 md:pt-12 lg:pt-16 pb-6 w-[90%] max-w-5xl mx-auto">
          <p className="inline-flex rounded-xs bg-teal-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            {content.tag}
          </p>
          <h1 className="main-title-size font-extrabold text-zinc-800 mt-4 leading-tight">{content.title}</h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-zinc-500 font-medium">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <p className="my-5 text-base text-zinc-600 leading-relaxed">{content.excerpt}</p>
          <div>
            <img src={post.logo} alt={content.title} className="w-56" />
          </div>
        </div>
      </section>

      <section>
        <div className="pb-16 md:pb-20 w-[90%] max-w-5xl mx-auto">
          <article className="bg-white rounded-xs border border-gray-200 p-6 md:p-8 space-y-12 shadow-sm">
            {steps.map((step, index) => {
              // For images, we still need to refer to the original English step object
              // if the telugu step object doesn't have them
              const originalStep = post.steps[index] || {};
              
              return (
                <div key={`${post.slug}-step-${index}`} className="space-y-4">
                  <div className="space-y-2 w-full">
                    <h2 className="text-xl md:text-2xl font-bold text-zinc-800 tracking-tight">{step.title}</h2>
                    <div className="text-sm md:text-base space-y-3">
                      {step.subTitle && <h3 className="text-lg font-bold text-zinc-700">{step.subTitle}</h3>}
                      {step.description_one && renderStepDescription(step.description_one)}
                      {step.description_two && renderStepDescription(step.description_two)}
                      {step.description_three && renderStepDescription(step.description_three)}
                      {step.description_four && renderStepDescription(step.description_four)}
                      {step.description_five && renderStepDescription(step.description_five)}
                      {step.description_six && renderStepDescription(step.description_six)}
                      {step.description_seven && renderStepDescription(step.description_seven)}
                      {step.description_eight && renderStepDescription(step.description_eight)}
                      {step.bullets && (
                        <ul className="list-disc pl-5 space-y-2 text-zinc-700 font-medium">
                          {step.bullets.map((bullet, bulletIndex) => (
                            <li key={`${post.slug}-bullet-${bulletIndex}`}>{bullet}</li>
                          ))}
                        </ul>
                      )}

                      {/* Regular Step Images Slider - Using originalStep for images */}
                      {(originalStep.setps_img || originalStep.steps_img) && (
                        <BlogImageSlider 
                          images={originalStep.setps_img || originalStep.steps_img || []} 
                        />
                      )}

                      {/* Paragraph Step Images Slider */}
                      {step.para_setps_img_slider && step.para_setps_img_slider.length > 0 && (
                        <BlogImageSlider 
                          images={step.para_setps_img_slider} 
                        />
                      )}

                      {step.para_setps_img && step.para_setps_img.length > 0 && step.para_setps_img.map((item, paraIndex) => (
                        <div key={`${post.slug}-para-step-${index}-${paraIndex}`} className="mt-10 space-y-4">
                          {item.paragraph && (
                            <div className="bg-zinc-50 border-l-4 border-teal-500 p-4 rounded-xs">
                              <p
                                className="text-zinc-700 leading-relaxed font-medium"
                                dangerouslySetInnerHTML={{ __html: item.paragraph }}
                              />
                            </div>
                          )}
                          {item.image && (
                            <div className="overflow-hidden rounded-xs border-4 border-gray-400">
                              <img
                                src={item.image}
                                alt={`Step ${index + 1} Para Image ${paraIndex + 1}`}
                                className="w-full rounded-xs"
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </article>
        </div>
      </section>
    </main>
  );
}
