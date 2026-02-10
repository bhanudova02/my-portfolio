export default function Header() {
    return (
        <div className="border-b border-gray-100 py-3 px-4">
            <div className="flex justify-between items-center w-[90%] mx-auto">
                <div className="flex items-center gap-px">
                    <img src="./shopify _icon.png" width="100%" height="100%" className="w-9 h-full" />
                    <h2 className="text-[20px] font-extrabold mt-1 text-gray-700">Section<span className="text-teal-700">Lab</span></h2>
                </div>
                <div>
                    <ul className="flex items-center gap-4 text-[15px] font-semibold text-gray-700">
                        <li>Home</li>
                        <li>Categories</li>
                        <li>Tutorials</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}