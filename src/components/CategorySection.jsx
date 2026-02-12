import { useEffect, useState } from "react";
import { LuShieldCheck } from "react-icons/lu";
import { MdOutlineViewCarousel } from "react-icons/md";
import { TbLayoutNavbar } from "react-icons/tb";
import { BsGrid } from "react-icons/bs";
import { RiGalleryLine } from "react-icons/ri";
import { FiArrowUpRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { fetchCategories } from "../lib/api";

export default function CategorySection() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const categoryIcons = {
        "hero-sections": <LuShieldCheck className="text-2xl" />,
        carousels: <MdOutlineViewCarousel className="text-2xl" />,
        headers: <TbLayoutNavbar className="text-2xl" />,
        grids: <BsGrid className="text-2xl" />,
        gallery: <RiGalleryLine className="text-2xl" />,
    };

    useEffect(() => {
        let isMounted = true;

        const loadCategories = async () => {
            try {
                const data = await fetchCategories();
                if (isMounted) setCategories(data);
            } catch {
                if (isMounted) setCategories([]);
            }
        };

        loadCategories();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section id="browse-section-type" className="bg-[#f4f7f6] border-b border-gray-200 scroll-mt-24">
            <div className="py-12 md:py-16 w-[90%] max-w-6xl mx-auto space-y-8">
                <div className="text-center space-y-3">
                   
                    <h2 className="main-title-size text-gray-800 font-bold">Browse By Section Type</h2>
                    <p className="text-sm text-zinc-500 max-w-2xl mx-auto">
                        Pick a category and explore ready-to-use Shopify section demos.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {categories.map((item, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => navigate(`/categories/${item.slug}`)}
                            className="bg-white px-5 py-5 border border-gray-200 hover:border-teal-300 rounded-xs transition-all duration-200 cursor-pointer select-none text-left"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xs bg-teal-50 text-teal-700">
                                    {categoryIcons[item.slug]}
                                </span>
                                <FiArrowUpRight className="text-zinc-400 text-lg" />
                            </div>
                            <h3 className="text-gray-800 text-lg mt-4 font-semibold">{item.name}</h3>
                            <p className="text-sm text-zinc-500 mt-2 leading-relaxed">{item.description}</p>
                            <p className="text-sm font-semibold text-teal-700 mt-4">View demos</p>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
