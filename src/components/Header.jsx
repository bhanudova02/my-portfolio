import { useEffect, useRef, useState } from "react";
import { FiBookOpen, FiChevronDown, FiFolder, FiGrid, FiHome, FiInfo, FiMail, FiShoppingBag, FiX } from "react-icons/fi";
import { HiOutlineBars3 } from "react-icons/hi2";
import { useLocation, useNavigate } from "react-router-dom";
import { categories } from "../lib/categories";

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileMenuVisible, setIsMobileMenuVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileMenuCloseTimeoutRef = useRef(null);

  const mobileTransitionMs = 280;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCategoriesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    return () => {
      if (mobileMenuCloseTimeoutRef.current) {
        window.clearTimeout(mobileMenuCloseTimeoutRef.current);
      }
    };
  }, []);

  const navItemClass = (isActive) =>
    `cursor-pointer transition-colors duration-200 ${isActive ? "text-teal-700" : "text-gray-700 hover:text-teal-700"
    }`;
  const navUnderlineClass = (isActive) =>
    `relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-1/2 after:rounded-full after:bg-teal-600 after:transition-transform after:duration-200 ${isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
    }`;
  const mobileUnderlineClass = (isActive) =>
    `relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-1/2 after:rounded-full after:bg-teal-600 ${isActive ? "after:scale-x-100" : "after:scale-x-0"
    }`;
  const isBlogRoute = pathname === "/blog" || pathname.startsWith("/blog/");
  const selectedCategorySlug = pathname.startsWith("/categories/")
    ? pathname.replace("/categories/", "")
    : "";
  const handleNavigate = (to) => {
    if (pathname === to) {
      return;
    }
    navigate(to);
    window.scrollTo({ top: 0, behavior: "auto" });
  };
  const openMobileMenu = () => {
    if (mobileMenuCloseTimeoutRef.current) {
      window.clearTimeout(mobileMenuCloseTimeoutRef.current);
      mobileMenuCloseTimeoutRef.current = null;
    }

    setIsMobileMenuVisible(true);
    window.requestAnimationFrame(() => {
      setIsMobileMenuOpen(true);
    });
  };
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileCategoriesOpen(false);

    if (mobileMenuCloseTimeoutRef.current) {
      window.clearTimeout(mobileMenuCloseTimeoutRef.current);
    }

    mobileMenuCloseTimeoutRef.current = window.setTimeout(() => {
      setIsMobileMenuVisible(false);
    }, mobileTransitionMs);
  };
  const mobileNavButtonClass = (isActive) =>
    `w-full text-left px-3.5 py-3 rounded-md border text-sm font-semibold transition-colors ${isActive
      ? "border-teal-200 bg-teal-50 text-teal-700"
      : "border-gray-200 text-gray-700 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
    }`;
  const mobileCategoryButtonClass = (isActive) =>
    `w-full text-left px-3.5 py-2.5 rounded-md text-sm transition-colors ${isActive ? "bg-teal-50 text-teal-700 font-semibold" : "text-gray-600 hover:bg-teal-50 hover:text-teal-700"
    }`;

  return (
    <div className="border-b border-gray-100 py-3 px-4">
      <div className="flex items-center justify-between md:hidden w-[94%] mx-auto">
        <button
          type="button"
          aria-label="Open menu"
          onClick={openMobileMenu}
          className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-gray-200 text-gray-700 hover:text-teal-700 hover:border-teal-200 transition-colors"
        >
          <HiOutlineBars3 className="text-[18px]" />
        </button>

        <button
          type="button"
          onClick={() => {
            handleNavigate("/");
            closeMobileMenu();
          }}
          className="flex items-center gap-1 cursor-pointer"
        >
          <img src="/logo.png" width="100%" height="100%" className="w-8 h-full" alt="bhanudova.in logo" />
          <h2 className="text-[19px] font-extrabold mt-1 text-gray-700">
            bhanudova.<span className="text-teal-700">in</span>
          </h2>
        </button>
      </div>

      <div className="hidden md:flex justify-between items-center w-[90%] mx-auto">
        <button
          type="button"
          onClick={() => handleNavigate("/")}
          className="flex items-center gap-px cursor-pointer"
        >
          <img src="/logo.png" width="100%" height="100%" className="w-9 h-full" alt="bhanudova.in logo" />
          <h2 className="text-[20px] font-extrabold mt-1 text-gray-700">
            bhanudova.<span className="text-teal-700">in</span>
          </h2>
        </button>

        <div>
          <ul className="flex items-center gap-6 text-[15px] font-semibold">
            <li>
              <button type="button" onClick={() => handleNavigate("/")} className={navItemClass(pathname === "/")}>
                <span className={navUnderlineClass(pathname === "/")}>Home</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => handleNavigate("/shopify")} className={navItemClass(pathname === "/shopify")}>
                <span className={navUnderlineClass(pathname === "/shopify")}>Shopify</span>
              </button>
            </li>

            <li className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsCategoriesOpen((prev) => !prev)}
                className={`${navItemClass(pathname.startsWith("/categories/"))} flex items-center gap-1`}
              >
                <span className={navUnderlineClass(pathname.startsWith("/categories/"))}>Shopify-Categories</span>
                <FiChevronDown
                  className={`text-sm transition-transform duration-200 ${isCategoriesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isCategoriesOpen && (
                <div className="absolute top-full right-0 mt-3 min-w-52 bg-white border border-gray-200 rounded-sm shadow-lg py-1 z-50 p-1">
                  <div className="absolute -top-1.5 right-4 h-3 w-3 rotate-45 bg-white border-l border-t border-gray-200" />
                  <div className="space-y-0.5 max-h-60 overflow-y-auto pr-1">
                    {categories.map((category) => (
                      <button
                        key={category.slug}
                        type="button"
                        onClick={() => {
                          handleNavigate(`/categories/${category.slug}`);
                          setIsCategoriesOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-sm cursor-pointer transition-colors ${selectedCategorySlug === category.slug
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
              <button type="button" onClick={() => handleNavigate("/blog")} className={navItemClass(isBlogRoute)}>
                <span className={navUnderlineClass(isBlogRoute)}>Blog</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => handleNavigate("/about")} className={navItemClass(pathname === "/about")}>
                <span className={navUnderlineClass(pathname === "/about")}>About</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => handleNavigate("/contact")} className={navItemClass(pathname === "/contact")}>
                <span className={navUnderlineClass(pathname === "/contact")}>Contact</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      {isMobileMenuVisible && (
        <div className="md:hidden fixed inset-0 z-[60]">
          <button
            type="button"
            aria-label="Close menu overlay"
            onClick={closeMobileMenu}
            className={`absolute inset-0 bg-black/35 transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100" : "opacity-0"
              }`}
          />

          <aside
            className={`absolute left-0 top-0 h-full w-[84%] max-w-[340px] bg-white border-r border-gray-100 shadow-xl p-4 transition-transform duration-300 ease-out ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
              }`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <button
                type="button"
                onClick={() => {
                  handleNavigate("/");
                  closeMobileMenu();
                }}
                className="flex items-center gap-1 cursor-pointer"
              >
                <img src="/logo.png" width="100%" height="100%" className="w-8 h-full" alt="bhanudova.in logo" />
                <h2 className="text-[19px] font-extrabold mt-1 text-gray-700">
                  bhanudova.in
                </h2>
              </button>

              <button
                type="button"
                aria-label="Close menu"
                onClick={closeMobileMenu}
                className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-gray-200 text-gray-600 hover:text-teal-700 hover:border-teal-200 transition-colors"
              >
                <FiX className="text-[18px]" />
              </button>
            </div>

            <nav className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  handleNavigate("/");
                  closeMobileMenu();
                }}
                className={mobileNavButtonClass(pathname === "/")}
              >
                <span className="inline-flex items-center gap-2.5">
                  <FiHome className="text-[15px]" />
                  <span>Home</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleNavigate("/shopify");
                  closeMobileMenu();
                }}
                className={mobileNavButtonClass(pathname === "/shopify")}
              >
                <span className="inline-flex items-center gap-2.5">
                  <FiShoppingBag className="text-[15px]" />
                  <span>Shopify</span>
                </span>
              </button>

              <div className="border border-gray-200 rounded-md">
                <button
                  type="button"
                  onClick={() => setIsMobileCategoriesOpen((prev) => !prev)}
                  className={`w-full px-3.5 py-3 text-sm font-semibold flex items-center justify-between transition-colors ${pathname.startsWith("/categories/")
                      ? "text-teal-700 bg-teal-50"
                      : "text-gray-700 hover:bg-teal-50 hover:text-teal-700"
                    }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FiGrid className="text-[15px]" />
                    <span>Shopify-Categories</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FiFolder className="text-[15px] opacity-80" />
                    <FiChevronDown
                      className={`text-[15px] transition-transform duration-200 ${isMobileCategoriesOpen ? "rotate-180" : ""}`}
                    />
                  </span>
                </button>

                {isMobileCategoriesOpen && (
                  <div className="px-2.5 pb-2.5 space-y-1.5 max-h-72 overflow-y-auto">
                    {categories.map((category) => (
                      <button
                        key={category.slug}
                        type="button"
                        onClick={() => {
                          handleNavigate(`/categories/${category.slug}`);
                          closeMobileMenu();
                        }}
                        className={mobileCategoryButtonClass(selectedCategorySlug === category.slug)}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  handleNavigate("/blog");
                  closeMobileMenu();
                }}
                className={mobileNavButtonClass(isBlogRoute)}
              >
                <span className="inline-flex items-center gap-2.5">
                  <FiBookOpen className="text-[15px]" />
                  <span className={mobileUnderlineClass(isBlogRoute)}>Blog</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleNavigate("/about");
                  closeMobileMenu();
                }}
                className={mobileNavButtonClass(pathname === "/about")}
              >
                <span className="inline-flex items-center gap-2.5">
                  <FiInfo className="text-[15px]" />
                  <span>About</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleNavigate("/contact");
                  closeMobileMenu();
                }}
                className={mobileNavButtonClass(pathname === "/contact")}
              >
                <span className="inline-flex items-center gap-2.5">
                  <FiMail className="text-[15px]" />
                  <span>Contact</span>
                </span>
              </button>
            </nav>
          </aside>
        </div>
      )}
    </div>
  );
}
