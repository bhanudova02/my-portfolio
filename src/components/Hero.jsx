import HeroImg from "../assets/hero.png"
import { useNavigate } from "react-router-dom"

export default function Hero() {
    const navigate = useNavigate()

    return (
        <div className="bg-gray-50 border-b-2 border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 py-9 md:py-12 w-[90%] max-w-6xl mx-auto gap-8 md:gap-0">
                <div className="flex justify-center items-center">
                    <div className="space-y-4 text-left">
                        <div className="text-[30px] lg:text-[42px]  w-full max-w-65 sm:max-w-none font-bold leading-tight wrap-break-word space-y-1.5 text-zinc-800">
                            <h1 className="whitespace-normal">Ready-To-Use</h1>
                            <h2 className="whitespace-normal">Shopify Sections</h2>
                            <h3 className="whitespace-normal">& Liquid Code</h3>
                        </div>
                        <div className="text-sm md:text-base lg:text-xl text-gray-700">
                            <h3>Modern Shopify UI sections, reusable Liquid snippets, and design inspiration for developers and store owners.</h3>
                        </div>
                        <p className="text-xs md:text-sm text-gray-600">
                            Bhanu Dova (BhanuDova, Bhanudova, Bhanu Dova) is a Telugu Shopify developer sharing practical Shopify Liquid code, theme sections, and ecommerce UI patterns.
                        </p>
                        <div className="font-semibold flex items-center gap-2 sm:gap-3 justify-start text-sm md:text-base">
                            <button
                                type="button"
                                onClick={() => {
                                    const target = document.getElementById("browse-section-type")
                                    if (target) {
                                        target.scrollIntoView({ behavior: "smooth", block: "start" })
                                    }
                                }}
                                className="bg-zinc-800 text-white px-3 sm:px-4 py-2.5 rounded-sm border border-gray-200 whitespace-nowrap cursor-pointer"
                            >
                                Browse Sections
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate("/contact")}
                                className="bg-gray-100 text-zinc-800 px-3 sm:px-4 py-2.5 rounded-sm border border-gray-200 whitespace-nowrap cursor-pointer"
                            >
                                Contact Us
                            </button>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center items-center">
                    <img src={HeroImg} width="100%" height="100%" alt="Bhanu Dova Shopify Developer portfolio preview" className="w-full max-w-[420px] md:w-[80%]" />
                </div>
            </div>
        </div>
    )
}
