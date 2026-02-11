import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { categories } from "../lib/categories";

export default function Header({ pathname, onNavigate }) {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCategoriesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItemClass = (isActive) =>
    `cursor-pointer transition-colors duration-200 ${
      isActive ? "text-teal-700" : "text-gray-700 hover:text-teal-700"
    }`;
  const navUnderlineClass = (isActive) =>
    `relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-1/2 after:rounded-full after:bg-teal-600 after:transition-transform after:duration-200 ${
      isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
    }`;
  const selectedCategorySlug = pathname.startsWith("/categories/")
    ? pathname.replace("/categories/", "")
    : "";

  return (
    <div className="border-b border-gray-100 py-3 px-4">
      <div className="flex justify-between items-center w-[90%] mx-auto">
        <button
          type="button"
          onClick={() => onNavigate("/")}
          className="flex items-center gap-px cursor-pointer"
        >
          <img src="/shopify _icon.png" width="100%" height="100%" className="w-9 h-full" />
          <h2 className="text-[20px] font-extrabold mt-1 text-gray-700">
            Section<span className="text-teal-700">Lab</span>
          </h2>
        </button>

        <div>
          <ul className="flex items-center gap-6 text-[15px] font-semibold">
            <li>
              <button type="button" onClick={() => onNavigate("/")} className={navItemClass(pathname === "/")}>
                <span className={navUnderlineClass(pathname === "/")}>Home</span>
              </button>
            </li>

            <li className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsCategoriesOpen((prev) => !prev)}
                className={`${navItemClass(pathname.startsWith("/categories/"))} flex items-center gap-1`}
              >
                <span className={navUnderlineClass(pathname.startsWith("/categories/"))}>Categories</span>
                <FiChevronDown
                  className={`text-sm transition-transform duration-200 ${isCategoriesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isCategoriesOpen && (
                <div className="absolute top-full right-0 mt-3 min-w-52 bg-white border border-gray-200 rounded-sm shadow-lg py-1 z-50 p-1">
                  <div className="absolute -top-1.5 right-4 h-3 w-3 rotate-45 bg-white border-l border-t border-gray-200" />
                  <div className="space-y-0.5">
                    {categories.map((category) => (
                      <button
                        key={category.slug}
                        type="button"
                        onClick={() => {
                          onNavigate(`/categories/${category.slug}`);
                          setIsCategoriesOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-sm cursor-pointer transition-colors ${
                          selectedCategorySlug === category.slug
                            ? "text-teal-700 bg-teal-50 font-semibold"
                            : "text-gray-700 hover:bg-teal-50 hover:text-teal-700"
                        }`}
                      >
                        <span
                          className={
                            selectedCategorySlug === category.slug
                              ? "relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-1/2 after:rounded-full after:bg-teal-600"
                              : ""
                          }
                        >
                          {category.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </li>

            <li>
              <button type="button" onClick={() => onNavigate("/tutorials")} className={navItemClass(pathname === "/tutorials")}>
                <span className={navUnderlineClass(pathname === "/tutorials")}>Tutorials</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("/blog")} className={navItemClass(pathname === "/blog")}>
                <span className={navUnderlineClass(pathname === "/blog")}>Blog</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("/contact")} className={navItemClass(pathname === "/contact")}>
                <span className={navUnderlineClass(pathname === "/contact")}>Contact</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
