import { LuShieldCheck } from "react-icons/lu";
import { MdOutlineViewCarousel } from "react-icons/md";
import { TbLayoutNavbar } from "react-icons/tb";
import { BsGrid } from "react-icons/bs";
import { RiGalleryLine } from "react-icons/ri";
import { categories } from "../lib/categories";

export default function CategorySection({ onNavigate }) {
    const categoryIcons = {
        "hero-sections": <LuShieldCheck className="text-2xl" />,
        carousels: <MdOutlineViewCarousel className="text-2xl" />,
        headers: <TbLayoutNavbar className="text-2xl" />,
        grids: <BsGrid className="text-2xl" />,
        gallery: <RiGalleryLine className="text-2xl" />,
    };

    return (
        <div className="bg-gray-white border-b-2 border-gray-100">
            <div className="py-12 md:py-16  w-[90%] max-w-6xl mx-auto space-y-6">

                {/* Title */}
                <div className="flex items-center justify-center gap-4">
                    <hr className="w-full border-gray-200" />
                    <h2 className="whitespace-nowrap text-gray-700 text-[26px] font-bold">
                        Categories
                    </h2>
                    <hr className="w-full border-gray-200" />
                </div>

                {/* Category Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

                    {categories.map((item, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => onNavigate(`/categories/${item.slug}`)}
                            className="bg-white shadow-xs px-4 py-8 border border-gray-100 hover:border-green-200 shadow-gray-500 hover:shadow-green-700 rounded-sm transition-all duration-300 cursor-pointer select-none active:scale-105"
                        >
                            <h3 className="text-gray-700 text-base flex items-center justify-center gap-2 font-semibold">
                                {categoryIcons[item.slug]}
                                {item.name}
                            </h3>
                        </button>
                    ))}

                </div>
            </div>
        </div>
    );
}
