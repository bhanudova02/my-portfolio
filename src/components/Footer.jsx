import { FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import { categories } from "../lib/categories";

export default function Footer() {
  return (
    <footer className="w-full bg-linear-to-r from-[#1f232a] via-[#1c2127] to-[#1f232a] text-gray-300">
      <div className="border-t border-white/10">
        <div className="w-[92%] max-w-7xl mx-auto py-12">
          <div className="grid gap-10 lg:grid-cols-[2.2fr_3fr]">
            <div className="lg:pr-6">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  className="w-10"
                  alt="logo"
                />
                <h2 className="text-2xl font-bold text-white">
                  bhanudova.<span className="text-teal-600">in</span>
                </h2>
              </div>

              <p className="text-sm mt-4 leading-relaxed text-gray-400">
                Expert in website development, fullstack application development, and custom Shopify solutions.
                Build high-performance websites and Shopify stores with modern UI components,
                scalable architecture, and proven storefront strategies.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <Link to="/blog" className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-widest hover:border-white/40 hover:text-white transition">
                  Read Blog
                </Link>
                <Link to="/contact" className="rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-widest hover:bg-white/20 hover:text-white transition">
                  Request Section
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6">
              <div>
                <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link to="/" className="hover:text-white transition cursor-pointer">Home</Link>
                  </li>
                  <li>
                    <Link to="/categories/hero-sections" className="hover:text-white transition cursor-pointer">Categories</Link>
                  </li>
                  <li>
                    <Link to="/blog" className="hover:text-white transition cursor-pointer">Blog</Link>
                  </li>
                  <li>
                    <Link to="/shopify" className="hover:text-white transition cursor-pointer">Shopify</Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-white transition cursor-pointer">About</Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-white transition cursor-pointer">Contact</Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-4">Categories</h3>
                <ul className="space-y-2 text-sm">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <Link to={`/categories/${category.slug}`} className="hover:text-white transition cursor-pointer">
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                  <div className="space-y-3 text-sm">
                    <a 
                      href="https://www.instagram.com/bhanu_shopify_developer?igsh=MXVxdzdsd2pmeWM4MQ==" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:text-white transition cursor-pointer"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                        <FaInstagram />
                      </span>
                      Instagram
                    </a>

                    <a 
                      href="https://youtube.com/@bhanu_shopifydeveloper?si=x5_17hBAVPWdM5yT" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:text-white transition cursor-pointer"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                        <FaYoutube />
                      </span>
                      Youtube
                    </a>

                    <a 
                      href="https://www.linkedin.com/in/bhanu-dova-7b0295371" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:text-white transition cursor-pointer"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                        <FaLinkedin />
                      </span>
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex  items-center justify-center gap-4 border-t border-white/10 pt-6 text-xs text-gray-400 md:flex-row md:items-center">
            <p>© 2026 bhanudova.in. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
