import { FaGithub, FaInstagram, FaLinkedin, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

export default function ContactPage() {
  const socialLinks = [
    { name: "Instagram", icon: FaInstagram, href: "#" },
    { name: "WhatsApp", icon: FaWhatsapp, href: "#" },
    { name: "Telegram", icon: FaTelegramPlane, href: "#" },
    { name: "LinkedIn", icon: FaLinkedin, href: "#" },
    { name: "GitHub", icon: FaGithub, href: "#" },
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
              Customize Your
              <br />
              Shopify Theme
            </h1>
            <p className="mt-4 text-sm md:text-base text-zinc-600 max-w-md">
              Share your requirement and we will help you create the exact custom section design for your Shopify
              store.
            </p>

            <div className="mt-6 space-y-2 text-sm text-zinc-600">
              <p>1. Tell us your idea.</p>
              <p>2. Share your store style.</p>
              <p>3. Get your custom section plan.</p>
            </div>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-xs border border-zinc-200 bg-white px-3 py-2">
              {socialLinks.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition hover:border-teal-500 hover:text-teal-700"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-xs bg-white p-5 md:p-7">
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
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us what custom section design you need..."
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
