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
            <div className="py-12 md:py-16 w-[90%] max-w-6xl mx-auto space-y-8">
                <div className={showTitle ? "block" : "hidden"}>
                    <div className="flex items-center justify-center gap-4">
                        <hr className="w-full text-gray-200" />
                        <h2 className="whitespace-nowrap text-gray-700 text-[26px] font-bold">{title}</h2>
                        <hr className="w-full text-gray-200" />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {items.map((data, i) =>
                        <div key={`${data.title}-${i}`}>
                            <div className="bg-white p-4 border border-gray-200 rounded-md space-y-4 shadow-sm">
                                <div>
                                    <img
                                        src={data.imgSrc}
                                        alt={data.title}
                                        width="100%"
                                        height="100%"
                                        className="w-full h-48 object-cover rounded-sm"
                                    />
                                </div>
                                <div className="flex justify-between items-end gap-3">
                                    <div className="min-w-0">
                                        <h3 className="text-base md:text-lg font-bold text-zinc-700">{data.title}</h3>
                                        <span className="text-sm font-medium text-zinc-500 break-all">{data.fileName}</span>
                                    </div>
                                    <div className="shrink-0">
                                        <button
                                            className="text-xs border border-zinc-800 bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 font-semibold rounded-sm active:scale-105 cursor-pointer transition-all duration-300"
                                            onClick={() => setActiveItem(data)}
                                        >
                                            View Code
                                        </button>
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
