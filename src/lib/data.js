export const FeaturedSectionData = [
    {
        imgSrc: "../assets/section_img/PromotionalGridSection.png",
        title: "PromotionalGridSection",
        fileName: "PromotionalGridSection.liquid",
        mianCode: `
        import Beauty from "../assets/Beauty.png";
        import Unique_Gifts from "../assets/unique_gifts.jpg";
        import Earbuds from "../assets/Earbuds.jpg";
        import Fashion from "../assets/new_in_fashion.jpg";
        import { FaChevronRight } from "react-icons/fa";
        export default function PromotionalGridSection() {
            return (
                <section className="w-full bg-gray-100 px-3 md:px-8 py-6 md:py-10">

                    {/* MOBILE */}
                    <div className="block md:hidden w-full overflow-x-auto">
                        <div className="flex flex-row gap-3">

                            {[Beauty, Earbuds, Unique_Gifts, Beauty].map((img, i) => (
                                <div key={i} className="w-40 h-40 flex-none">
                                    <div className="relative overflow-hidden rounded-md h-full group">
                                        <img
                                            src={img}
                                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/20"></div>
                                        <div className="absolute inset-0 flex flex-col justify-end p-3 text-white">
                                            <p className="font-semibold text-xs">Beauty</p>
                                            <button className="mt-1 bg-yellow-300 text-black px-2 py-1 text-xs rounded-full w-fit font-semibold">
                                                Shop now
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* DESKTOP & TAB */}
                    <div className="hidden md:block max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

                            {/* LEFT GRID */}
                            <div className="grid grid-rows-2 gap-3 h-80 lg:h-105">

                                <div className="relative overflow-hidden rounded-md h-full group">
                                    <img
                                        src={Beauty}
                                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/40 z-10"></div>
                                    <div className="absolute inset-0 flex flex-col justify-center p-6 text-white z-20">
                                        <p className="font-semibold text-xl">Beauty</p>
                                        <button className="mt-2 text-white py-2 rounded-full w-fit font-semibold flex items-center gap-1 hover:underline transition-all duration-300 group/btn focus:outline-none">
                                            Shop now
                                            <FaChevronRight className="text-xs transition-transform duration-300 group-hover/btn:translate-x-1" />
                                        </button>
                                    </div>
                                </div>

                                <div className="relative overflow-hidden rounded-md h-full group">
                                    <img
                                        src={Unique_Gifts}
                                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/40 z-10"></div>
                                    <div className="absolute inset-0 flex flex-col justify-center p-6 text-white z-20">
                                        <p className="font-semibold">Unique Gifts</p>
                                        <button className="mt-2 text-white py-2 rounded-full w-fit font-semibold flex items-center gap-1 hover:underline transition-all duration-300 group/btn focus:outline-none">
                                            Shop now
                                            <FaChevronRight className="text-xs transition-transform duration-300 group-hover/btn:translate-x-1" />
                                        </button>
                                    </div>
                                </div>

                            </div>

                            {/* CENTER */}
                            <div className="relative overflow-hidden rounded-md h-80 lg:h-105 group">
                                <img
                                    src={Earbuds}
                                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 z-10"></div>
                                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white z-20">
                                    <p className="font-semibold">New in</p>
                                    <h2 className="text-3xl font-bold">Earbuds</h2>
                                    <button className="mt-4 bg-yellow-300 text-black px-6 py-3 rounded-full w-fit font-semibold  transition-all duration-300 ease-out cursor-pointer hover:shadow-[0_0_20px_rgba(253,224,71,0.8)]">
                                        Shop now
                                    </button>
                                </div>
                            </div>

                            {/* RIGHT */}
                            <div className="relative overflow-hidden rounded-md h-80 lg:h-105 group">
                                <img
                                    src={Fashion}
                                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 z-10"></div>
                                <div className="absolute inset-0 flex flex-col justify-center p-10 text-white z-20">
                                    <p className="font-semibold">New in</p>
                                    <h2 className="text-4xl font-bold">Fashion</h2>
                                    <button className="mt-4 bg-yellow-300 text-black px-6 py-3 rounded-full w-fit font-semibold  transition-all duration-300 ease-out cursor-pointer hover:shadow-[0_0_20px_rgba(253,224,71,0.8)]">
                                        Shop now
                                    </button>   
                                </div>
                            </div>

                        </div>
                    </div>

                </section>
            );
        }
        `
    },
     {
        imgSrc: "../assets/section_img/PromotionalGridSection.png",
        title: "PromotionalGridSection",
        fileName: "PromotionalGridSection.liquid",
        mianCode: `
        import Beauty from "../assets/Beauty.png";
        import Unique_Gifts from "../assets/unique_gifts.jpg";
        import Earbuds from "../assets/Earbuds.jpg";
        import Fashion from "../assets/new_in_fashion.jpg";
        import { FaChevronRight } from "react-icons/fa";
        export default function PromotionalGridSection() {
            return (
                <section className="w-full bg-gray-100 px-3 md:px-8 py-6 md:py-10">

                    {/* MOBILE */}
                    <div className="block md:hidden w-full overflow-x-auto">
                        <div className="flex flex-row gap-3">

                            {[Beauty, Earbuds, Unique_Gifts, Beauty].map((img, i) => (
                                <div key={i} className="w-40 h-40 flex-none">
                                    <div className="relative overflow-hidden rounded-md h-full group">
                                        <img
                                            src={img}
                                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/20"></div>
                                        <div className="absolute inset-0 flex flex-col justify-end p-3 text-white">
                                            <p className="font-semibold text-xs">Beauty</p>
                                            <button className="mt-1 bg-yellow-300 text-black px-2 py-1 text-xs rounded-full w-fit font-semibold">
                                                Shop now
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* DESKTOP & TAB */}
                    <div className="hidden md:block max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

                            {/* LEFT GRID */}
                            <div className="grid grid-rows-2 gap-3 h-80 lg:h-105">

                                <div className="relative overflow-hidden rounded-md h-full group">
                                    <img
                                        src={Beauty}
                                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/40 z-10"></div>
                                    <div className="absolute inset-0 flex flex-col justify-center p-6 text-white z-20">
                                        <p className="font-semibold text-xl">Beauty</p>
                                        <button className="mt-2 text-white py-2 rounded-full w-fit font-semibold flex items-center gap-1 hover:underline transition-all duration-300 group/btn focus:outline-none">
                                            Shop now
                                            <FaChevronRight className="text-xs transition-transform duration-300 group-hover/btn:translate-x-1" />
                                        </button>
                                    </div>
                                </div>

                                <div className="relative overflow-hidden rounded-md h-full group">
                                    <img
                                        src={Unique_Gifts}
                                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/40 z-10"></div>
                                    <div className="absolute inset-0 flex flex-col justify-center p-6 text-white z-20">
                                        <p className="font-semibold">Unique Gifts</p>
                                        <button className="mt-2 text-white py-2 rounded-full w-fit font-semibold flex items-center gap-1 hover:underline transition-all duration-300 group/btn focus:outline-none">
                                            Shop now
                                            <FaChevronRight className="text-xs transition-transform duration-300 group-hover/btn:translate-x-1" />
                                        </button>
                                    </div>
                                </div>

                            </div>

                            {/* CENTER */}
                            <div className="relative overflow-hidden rounded-md h-80 lg:h-105 group">
                                <img
                                    src={Earbuds}
                                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 z-10"></div>
                                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white z-20">
                                    <p className="font-semibold">New in</p>
                                    <h2 className="text-3xl font-bold">Earbuds</h2>
                                    <button className="mt-4 bg-yellow-300 text-black px-6 py-3 rounded-full w-fit font-semibold  transition-all duration-300 ease-out cursor-pointer hover:shadow-[0_0_20px_rgba(253,224,71,0.8)]">
                                        Shop now
                                    </button>
                                </div>
                            </div>

                            {/* RIGHT */}
                            <div className="relative overflow-hidden rounded-md h-80 lg:h-105 group">
                                <img
                                    src={Fashion}
                                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 z-10"></div>
                                <div className="absolute inset-0 flex flex-col justify-center p-10 text-white z-20">
                                    <p className="font-semibold">New in</p>
                                    <h2 className="text-4xl font-bold">Fashion</h2>
                                    <button className="mt-4 bg-yellow-300 text-black px-6 py-3 rounded-full w-fit font-semibold  transition-all duration-300 ease-out cursor-pointer hover:shadow-[0_0_20px_rgba(253,224,71,0.8)]">
                                        Shop now
                                    </button>   
                                </div>
                            </div>

                        </div>
                    </div>

                </section>
            );
        }
        `
    },
    
]