import { useState } from "react"
import { FeaturedSectionData } from "../lib/data"
import Modal from "./Modal"
export default function FeaturedSection({
    title = "Featured Shopify Section",
    items = FeaturedSectionData,
    showTitle = true,
    bgClass = "bg-[#f7f6f9]",
}) {
    const [activeItem, setActiveItem] = useState(null)

    return (
        <div className={`${bgClass} border-b border-gray-200`}>
            <div className="py-9 sm:py-12 md:py-16 w-[80%] max-w-6xl mx-auto space-y-6 sm:space-y-8">
                <div className={showTitle ? "block" : "hidden"}>
                    <div className="flex items-center justify-center gap-2 sm:gap-4">
                        <hr className="hidden sm:block w-full text-gray-200" />
                        <h2 className="text-gray-700 text-[27px] sm:text-3xl lg:text-4xl font-bold text-center leading-tight md:whitespace-nowrap">
                            {title}
                        </h2>
                        <hr className="hidden sm:block w-full text-gray-200" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((data, i) =>
                        <div key={`${data.title}-${i}`}>
                            <div className="bg-white p-3.5 sm:p-4 border border-gray-200 rounded-md space-y-3.5 sm:space-y-4 shadow-sm">
                                <div>
                                    <img
                                        src={data.imgSrc}
                                        alt={data.title}
                                        width="100%"
                                        height="100%"
                                        className="w-full h-44 sm:h-48 object-cover rounded-sm"
                                    />
                                </div>
                                <div className="">
                                    <div className="min-w-0">
                                        <h3 className="text-[15px] sm:text-base lg:text-lg font-bold text-zinc-700">{data.title}</h3>
                                    </div>
                                    <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                        <span className="text-[12px] sm:text-[13px] lg:text-sm font-medium text-zinc-500 break-words sm:break-all">.liquid</span>
                                        <div className="w-full sm:w-auto">
                                            <button
                                                className="w-full sm:w-auto text-[11px] sm:text-xs lg:text-sm border border-zinc-800 bg-zinc-800 hover:bg-zinc-700 text-white px-3 sm:px-4 py-2 font-semibold rounded-sm active:scale-105 cursor-pointer transition-all duration-300"
                                                onClick={() => setActiveItem(data)}
                                            >
                                                View Code
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {activeItem && (
                <Modal
                    fileName={activeItem.fileName}
                    mainCode={activeItem.mianCode}
                    onClose={() => setActiveItem(null)}
                />
            )}
        </div>
    )
}
