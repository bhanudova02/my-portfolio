import { FaGithub, FaInstagram, FaLinkedin, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

export default function ContactPage() {
  const socialAccounts = [
    { name: "WhatsApp", icon: <FaWhatsapp />, href: import.meta.env.VITE_SOCIAL_WHATSAPP || "#" },
    { name: "Instagram", icon: <FaInstagram />, href: import.meta.env.VITE_SOCIAL_INSTAGRAM || "#" },
    { name: "Telegram", icon: <FaTelegramPlane />, href: import.meta.env.VITE_SOCIAL_TELEGRAM || "#" },
    { name: "LinkedIn", icon: <FaLinkedin />, href: import.meta.env.VITE_SOCIAL_LINKEDIN || "#" },
    { name: "GitHub", icon: <FaGithub />, href: import.meta.env.VITE_SOCIAL_GITHUB || "#" },
  ];

  return (
    <main className="bg-gray-50">
      <section>
        <div className="pt-8 pb-14 md:py-14 lg:py-[72px] w-[90%] max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] gap-8 md:gap-10 items-start">
          <div>
            <p className="inline-flex rounded-xs bg-teal-100 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
              <span className="mt-1">Contact Us</span>
            </p>
            <h1 className="main-title-size font-extrabold text-zinc-800 mt-4 leading-tight">
              Shopify Theme
              <br />
              Customization Services
            </h1>
            <p className="mt-4 text-sm md:text-base text-zinc-600 max-w-md">
              Need Shopify theme updates, custom Liquid sections, or conversion-focused UI improvements?
              Share your requirements and get a practical implementation plan tailored to your store.
            </p>

            <div className="mt-6 space-y-2 text-sm text-zinc-600">
              <p>1. Tell us your current theme and goals.</p>
              <p>2. List the custom sections/features you need.</p>
              <p>3. Receive scope, timeline, and delivery plan.</p>
            </div>

            <div className="mt-5 rounded-xs border border-gray-200 bg-white px-4 py-3 max-w-lg">
              <p className="text-xs font-semibold text-zinc-700">Social Accounts</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-4">
                {socialAccounts.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-800 transition-colors"
                  >
                    <span className="text-base">{social.icon}</span>
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>

          <div className="rounded-xs bg-white p-5 md:p-7 border-2 border-gray-200">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-zinc-800">Start Your Shopify Customization Request</h2>
              <p className="text-sm text-zinc-500 mt-1">Share your details and we will get back with scope, timeline, and next steps.</p>
            </div>
            <form className="space-y-5">
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full rounded-xs border border-gray-300 px-3.5 py-2.5 text-sm text-zinc-700 outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@email.com"
                    className="w-full rounded-xs border border-gray-300 px-3.5 py-2.5 text-sm text-zinc-700 outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 000 000 0000"
                    className="w-full rounded-xs border border-gray-300 px-3.5 py-2.5 text-sm text-zinc-700 outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                  Project Requirements
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us your customization and custom section needs..."
                  className="w-full rounded-xs border border-gray-300 px-3.5 py-2.5 text-sm text-zinc-700 outline-none focus:border-teal-500 resize-y"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 px-4 py-2.5 rounded-xs transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
