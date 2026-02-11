import { FaTwitter, FaYoutube, FaGithub } from "react-icons/fa";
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
                  src="/shopify _icon.png"
                  className="w-10"
                  alt="logo"
                />
                <h2 className="text-2xl font-bold text-white">
                  Section<span className="text-green-400">Lab</span>
                </h2>
              </div>

              <p className="text-sm mt-4 leading-relaxed text-gray-400">
                The ultimate resource for Shopify developers to find ready-to-use
                sections and Liquid code snippets. Build better Shopify stores
                with modern UI components.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <button className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-widest hover:border-white/40 hover:text-white transition">
                  Get Updates
                </button>
                <button className="rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-widest hover:bg-white/20 hover:text-white transition">
                  Submit Section
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3">
              <div>
                <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/" className="hover:text-white transition cursor-pointer">Home</a>
                  </li>
                  <li>
                    <a href="/categories/hero-sections" className="hover:text-white transition cursor-pointer">Categories</a>
                  </li>
                  <li>
                    <a href="/tutorials" className="hover:text-white transition cursor-pointer">Tutorials</a>
                  </li>
                  <li>
                    <a href="/blog" className="hover:text-white transition cursor-pointer">Blog</a>
                  </li>
                  <li>
                    <a href="/contact" className="hover:text-white transition cursor-pointer">Contact</a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-4">Categories</h3>
                <ul className="space-y-2 text-sm">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <a href={`/categories/${category.slug}`} className="hover:text-white transition cursor-pointer">
                        {category.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 hover:text-white transition cursor-pointer">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                        <FaTwitter />
                      </span>
                      Twitter
                    </div>

                    <div className="flex items-center gap-3 hover:text-white transition cursor-pointer">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                        <FaYoutube />
                      </span>
                      Youtube
                    </div>

                    <div className="flex items-center gap-3 hover:text-white transition cursor-pointer">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                        <FaGithub />
                      </span>
                      GitHub
                    </div>
                  </div>
                </div>

               
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-gray-400 md:flex-row md:items-center">
            <p>© 2026 SectionLab. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-white transition cursor-pointer">Privacy</span>
              <span className="hover:text-white transition cursor-pointer">Terms</span>
              <span className="hover:text-white transition cursor-pointer">Status</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
