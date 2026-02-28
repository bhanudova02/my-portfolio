import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  FaEnvelope,
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaTelegramPlane,
  FaWhatsapp,
  FaPaperPlane,
  FaSpinner,
  FaUpload,
  FaTimes,
  FaFileAlt
} from "react-icons/fa";

// Form Validation Schema
const contactFormSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  message: z.string().optional(),
});

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [file, setFile] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
  });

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

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) {
        alert("Maximum file size is 5MB");
        return;
      }
      setFile(selectedFile);
    }
  };

  const removeFile = () => setFile(null);

  const onSubmit = async (validatedData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      let attachmentUrl = "No attachment";
      let attachmentName = "No attachment";

      if (file) {
        const cloudName = "djghsszsx";
        const uploadPreset = "bhanudova";

        const formDataCloudinary = new FormData();
        formDataCloudinary.append("file", file);
        formDataCloudinary.append("upload_preset", uploadPreset);
        formDataCloudinary.append("folder", "contact_attachments");

        const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/upload`, {
          method: "POST",
          body: formDataCloudinary,
        });

        if (!response.ok) {
          throw new Error("Failed to upload file to Cloudinary");
        }

        const data = await response.json();
        attachmentUrl = data.secure_url;
        attachmentName = file.name;
      }

      // Submit form data to FormSubmit.co
      const contactEmail = "dovabhanu6@gmail.com";
      const submitResponse = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...validatedData,
          attachmentUrl: attachmentUrl,
          attachmentName: attachmentName,
          _subject: `New Inquiry from ${validatedData.fullName}`,
          _template: "table"
        }),
      });

      if (!submitResponse.ok) {
        throw new Error("Failed to submit form");
      }

      setSubmitStatus({ type: 'success', message: "Message sent successfully! We'll get back to you soon." });
      reset();
      setFile(null);
    } catch (err) {
      setSubmitStatus({ type: 'error', message: err.message || "An unexpected error occurred." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-gray-50 font-sans relative">
      {/* Loading Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 z-100 bg-white/80 backdrop-blur-sm flex items-center justify-center">
          <div className="text-center space-y-3">
            <FaSpinner className="h-10 w-10 text-teal-600 animate-spin mx-auto" />
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-800">Sending Your Message...</p>
          </div>
        </div>
      )}

      <section>
        <div className="pt-8 pb-14 md:py-14 lg:py-18 w-[90%] max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] gap-12 md:gap-16 items-start">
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

            <div className="pt-4">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-400 mb-4">How it works</p>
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
                  target={item.label === "WhatsApp" ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-zinc-200 text-teal-600 shadow-sm transition-all group-hover:bg-teal-600 group-hover:border-teal-600 group-hover:text-white">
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
            {submitStatus && (
              <div className={`mb-6 p-4 rounded-xs text-sm font-semibold ${submitStatus.type === 'success' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                {submitStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                  Full Name
                </label>
                <input
                  id="fullName"
                  {...register("fullName")}
                  type="text"
                  placeholder="Enter your full name"
                  className={`w-full rounded-xs border ${errors.fullName ? 'border-red-400' : 'border-zinc-200'} bg-zinc-50/50 px-3.5 py-3 text-sm text-zinc-700 outline-none focus:border-teal-500 focus:bg-white transition-all`}
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-500 font-medium">{errors.fullName.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="email"
                    {...register("email")}
                    type="email"
                    placeholder="name@email.com"
                    className={`w-full rounded-xs border ${errors.email ? 'border-red-400' : 'border-zinc-200'} bg-zinc-50/50 px-3.5 py-3 text-sm text-zinc-700 outline-none focus:border-teal-500 focus:bg-white transition-all`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-500 font-medium">{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    {...register("phone")}
                    type="tel"
                    placeholder="+91 00000 00000"
                    className={`w-full rounded-xs border ${errors.phone ? 'border-red-400' : 'border-zinc-200'} bg-zinc-50/50 px-3.5 py-3 text-sm text-zinc-700 outline-none focus:border-teal-500 focus:bg-white transition-all`}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-500 font-medium">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                  Your Requirement
                </label>
                <textarea
                  id="message"
                  {...register("message")}
                  rows={5}
                  placeholder="Tell us what custom section design you need..."
                  className={`w-full rounded-xs border ${errors.message ? 'border-red-400' : 'border-zinc-200'} bg-zinc-50/50 px-3.5 py-3 text-sm text-zinc-700 outline-none focus:border-teal-500 focus:bg-white transition-all resize-y`}
                />
                {errors.message && <p className="mt-1 text-xs text-red-500 font-medium">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-white bg-teal-700 hover:bg-teal-800 px-8 py-3.5 rounded-xs transition-all shadow-lg shadow-teal-500/10 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <FaPaperPlane className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
