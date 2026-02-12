import { useEffect, useState } from "react";
import { FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { fetchCategories } from "../lib/api";

export default function Footer() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        if (isMounted) setCategories(data);
      } catch {
        if (isMounted) setCategories([]);
      }
    };

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  const socialLinks = [
    { name: "WhatsApp", icon: <FaWhatsapp />, href: import.meta.env.VITE_SOCIAL_WHATSAPP || "#" },
    { name: "Instagram", icon: <FaInstagram />, href: import.meta.env.VITE_SOCIAL_INSTAGRAM || "#" },
    { name: "GitHub", icon: <FaGithub />, href: import.meta.env.VITE_SOCIAL_GITHUB || "#" },
  ];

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
                  Section<span className="text-green-400">Lab</span>
                </h2>
              </div>

              <p className="text-sm mt-4 leading-relaxed text-gray-400">
                The ultimate resource for Shopify developers to find ready-to-use
                sections and Liquid code snippets. Build better Shopify stores
                with modern UI components.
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

            <div className="grid grid-cols-2 md:grid-cols-3">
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
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 hover:text-white transition cursor-pointer"
                      >
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                          {social.icon}
                        </span>
                        {social.name}
                      </a>
                    ))}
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
