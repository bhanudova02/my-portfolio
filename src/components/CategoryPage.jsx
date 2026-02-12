import { useEffect, useMemo, useState } from "react";
import FeaturedSection from "./FeaturedSection";
import { fetchCardsByCategoryId } from "../lib/api";

export default function CategoryPage({ category }) {
  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadCards = async () => {
      setIsLoading(true);
      setErrorMessage("");
      try {
        const data = await fetchCardsByCategoryId(category.id);
        if (isMounted) setCards(data);
      } catch (error) {
        if (isMounted) setErrorMessage(error.message || "Failed to load category cards.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadCards();

    return () => {
      isMounted = false;
    };
  }, [category.id]);

  const featuredItems = useMemo(
    () =>
      cards.map((item) => ({
        title: item.title,
        imgSrc: item.image_url || "/logo.png",
        fileName: item.file_name,
        mianCode: item.main_code,
      })),
    [cards]
  );

  return (
    <main className="bg-gray-50">
      <section>
        <div className="pt-8 pb-4  w-[90%] max-w-6xl mx-auto text-center border-b-2 border-gray-100">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">Category</p>
          <h1 className="main-title-size font-bold text-zinc-800 mt-3">
            {category.name} Sections
          </h1>
        </div>
      </section>
      {isLoading ? (
        <div className="w-[90%] max-w-6xl mx-auto py-10">
          <p className="text-sm text-zinc-500">Loading sections...</p>
        </div>
      ) : null}
      {errorMessage ? (
        <div className="w-[90%] max-w-6xl mx-auto pt-6">
          <p className="text-sm text-red-600">{errorMessage}</p>
        </div>
      ) : null}
      <FeaturedSection items={featuredItems} showTitle={false} bgClass="bg-gray-50" />
    </main>
  );
}
