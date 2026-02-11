import HeroImg from "../assets/hero.png"
export default function Hero() {
    return (
        <div className="bg-gray-50 border-b-2 border-gray-100">
            <div className="grid grid-cols-2 py-12 w-[90%] max-w-6xl mx-auto">
                <div className="flex justify-center items-center">
                    <div className="space-y-4">
                        <div className="text-5xl font-bold space-y-1.5 text-zinc-800">
                            <h2>Ready-To-Use</h2>
                            <h2>Shopify Sections</h2>
                            <h2>& Liquid Code</h2>
                        </div>
                        <div className="text-xl">
                            <h3>Modern Shopify UI Setions, reusable Liqud snippets and desgin inspiration for developers and store owners</h3>
                        </div>
                        <div className="font-semibold flex items-center gap-3">
                            <button className="bg-zinc-800 text-white px-4 py-2.5 rounded-sm border border-gray-200">
                                Browse Sections
                            </button>
                            <button className="bg-gray-100 text-zinc-800 px-4 py-2.5 rounded-sm border border-gray-200">
                                Contact Us
                            </button>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center items-center">
                    <img src={HeroImg} width="100%" height="100%" alt="Hero" className="w-[80%]" />
                </div>
            </div>
        </div>
    )
}