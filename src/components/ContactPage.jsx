import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaPhoneAlt, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

export default function ContactPage() {
  const socialLinks = [
    { name: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/bhanu_shopify_developer" },
    { name: "WhatsApp", icon: FaWhatsapp, href: "https://wa.me/917660952680" },
    { name: "Telegram", icon: FaTelegramPlane, href: "#" },
    { name: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/in/bhanu-dova-7b0295371" },
    { name: "GitHub", icon: FaGithub, href: "#" },
  ];

  const contactInfo = [
    {
      label: "Email Us",
      value: "dovabhanu6@gmail.com",
      href: "mailto:dovabhanu6@gmail.com",
      icon: FaEnvelope,
    },
    {
      label: "Call Us",
      value: "+91 76609 52680",
      href: "tel:+917660952680",
      icon: FaPhoneAlt,
    },
    {
      label: "WhatsApp",
      value: "Chat with us",
      href: "https://wa.me/917660952680",
      icon: FaWhatsapp,
    },
  ];

  return (
    <main className="bg-gray-50 font-sans">
      <section>
        <div className="pt-8 pb-14 md:py-14 lg:py-18 w-[90%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 md:gap-16 items-start">
          <div>
            <p className="inline-flex rounded-xs bg-teal-100 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
              <span className="mt-1">Contact Us</span>
            </p>
            <h1 className="main-title-size font-extrabold text-zinc-800 mt-4 leading-tight">
              Customize Your
              Shopify Theme
            </h1>
            <p className="mt-4 text-sm md:text-base text-zinc-600 max-w-md">
              Share your requirement and we will help you create the exact custom section design for your Shopify
              store.
            </p>

            <div className="pt-4">
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">How it works</p>
              <div className="space-y-3 text-sm text-zinc-600 font-medium">
                <div className="flex items-center gap-3">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-100 text-[10px] text-teal-700">1</span>
                  <p>Tell us your idea.</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-100 text-[10px] text-teal-700">2</span>
                  <p>Share your store style.</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-100 text-[10px] text-teal-700">3</span>
                  <p>Get your custom section plan.</p>
                </div>
              </div>
            </div>

            {/* Quick Contact Info */}
            <div className="mt-8 space-y-6 md:space-y-0 lg:space-y-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-2">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Email Us" || item.label === "Call Us" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white border border-zinc-200 text-teal-600 shadow-sm transition-all group-hover:bg-teal-600 group-hover:border-teal-600 group-hover:text-white">
                    <item.icon className="text-base" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">{item.label}</p>
                    <p className="text-sm font-semibold text-zinc-800 group-hover:text-teal-700 transition-colors">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>


          </div>

          <div className="rounded-xs bg-white p-5 md:p-8 shadow-sm border border-zinc-100">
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
                  className="w-full rounded-xs border border-zinc-200 bg-zinc-50/50 px-3.5 py-3 text-sm text-zinc-700 outline-none focus:border-teal-500 focus:bg-white transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@email.com"
                    className="w-full rounded-xs border border-zinc-200 bg-zinc-50/50 px-3.5 py-3 text-sm text-zinc-700 outline-none focus:border-teal-500 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="w-full rounded-xs border border-zinc-200 bg-zinc-50/50 px-3.5 py-3 text-sm text-zinc-700 outline-none focus:border-teal-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                  Your Requirement
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us what custom section design you need..."
                  className="w-full rounded-xs border border-zinc-200 bg-zinc-50/50 px-3.5 py-3 text-sm text-zinc-700 outline-none focus:border-teal-500 focus:bg-white transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto inline-flex items-center justify-center text-sm font-bold uppercase tracking-wider text-white bg-teal-700 hover:bg-teal-800 px-8 py-3.5 rounded-xs transition-all shadow-lg shadow-teal-500/10 active:scale-95"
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
