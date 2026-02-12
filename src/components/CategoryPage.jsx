import FeaturedSection from "./FeaturedSection";
import { categoryDemoCards } from "../lib/data";

export default function CategoryPage({ category }) {
  const cards = categoryDemoCards[category.slug] || [];

  return (
    <main className="bg-gray-50">
      <section>
        <div className="pt-8 pb-4  w-[90%] max-w-6xl mx-auto text-center border-b-2 border-gray-100">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">Category</p>
          <h1 className="text-[27px] sm:text-3xl lg:text-4xl font-bold text-zinc-800 mt-3">
            {category.name} Sections
          </h1>
        </div>
      </section>
      <FeaturedSection items={cards} showTitle={false} bgClass="bg-gray-50" />
    </main>
  );
}
