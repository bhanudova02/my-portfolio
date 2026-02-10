import { useState } from "react"
import { FeaturedSectionData } from "../lib/data"
import PromotionalGridSection from "../assets/section_img/PromotionalGridSection.png"
import Modal from "./Modal"
export default function FeaturedSection() {
    const [activeItem, setActiveItem] = useState(null)

    return (
        <div className="bg-[#f7f6f9] border-b-2 border-gray-100">
            <div className="py-12 w-[90%] max-w-6xl mx-auto space-y-6">
                <div>
                    <div className="flex items-center justify-center gap-4">
                        <hr className="w-full text-gray-200" />
                        <h2 className="whitespace-nowrap text-gray-700 text-[26px] font-bold">Featured Shopify Section</h2>
                        <hr className="w-full text-gray-200" />
                    </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                    {FeaturedSectionData.map((data, i) =>
                        <div key={`${data.title}-${i}`}>
                            <div className="bg-white p-4 border-2 border-gray-200 rounded-sm space-y-3">
                                <div>
                                    <img src={PromotionalGridSection} alt={PromotionalGridSection} width="100%" height="100%" className="w-full h-full" />
                                </div>
                                <div className="flex justify-between items-start gap-2">
                                    <div>
                                        <h3 className="text-base font-bold text-zinc-600">PromotionalGridSection</h3>
                                        <span className="text-sm font-medium text-zinc-600">. Liquid</span>
                                    </div>
                                    <div className="mt-1">
                                        <button
                                            className="text-xs border bg-zinc-700 hover:bg-zinc-800 text-white px-3 py-2 font-bold rounded-sm active:scale-105 cursor-pointer hover:border-gray-300 transition-all duration-300"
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
