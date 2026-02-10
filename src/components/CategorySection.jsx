import { LuShieldCheck } from "react-icons/lu";
import { MdOutlineViewCarousel } from "react-icons/md";
import { TbLayoutNavbar } from "react-icons/tb";
import { BsGrid } from "react-icons/bs";
import { RiGalleryLine } from "react-icons/ri";

export default function CategorySection() {

    const categories = [
        {
            name: "Hero Sections",
            icon: <LuShieldCheck className="text-2xl" />,
            url: "/categories/hero-sections",
        },
        {
            name: "Carousels",
            icon: <MdOutlineViewCarousel className="text-2xl" />,
            url: "/categories/carousels",
        },
        {
            name: "Headers",
            icon: <TbLayoutNavbar className="text-2xl" />,
            url: "/categories/headers",
        },
        {
            name: "Grids",
            icon: <BsGrid className="text-2xl" />,
            url: "/categories/grids",
        },
        {
            name: "Gallery",
            icon: <RiGalleryLine className="text-2xl" />,
            url: "/categories/gallery",
        },
    ];

    return (
        <div className="bg-gray-white border-b-2 border-gray-100">
            <div className="py-12 w-[90%] max-w-6xl mx-auto space-y-6">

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
                        <div
                            key={index}
                            className="bg-white shadow-xs px-4 py-8 border border-gray-100 hover:border-green-200 shadow-gray-500 hover:shadow-green-700 rounded-sm transition-all duration-300 cursor-pointer select-none active:scale-105"
                        >
                            <h3 className="text-gray-700 text-base flex items-center justify-center gap-2 font-semibold">
                                {item.icon}
                                {item.name}
                            </h3>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
}
