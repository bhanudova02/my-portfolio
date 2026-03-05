import { useState } from "react";
import { useForm } from "react-hook-form";
import { GrMapLocation } from "react-icons/gr";
import { MdOutlineMail, MdPhoneInTalk } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { FaCheckCircle, FaSpinner } from "react-icons/fa";

export default function PortfolioContactSection() {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const contactEmail = "dovabhanu6@gmail.com";
      const submitResponse = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          _subject: `New Inquiry from ${data.fullName || "User"}`,
          _template: "table",
        }),
      });

      if (!submitResponse.ok) {
        throw new Error("Failed to submit form");
      }

      setShowModal(true);
      reset();
    } catch (err) {
      setErrorMessage(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div id="contact" className="bg-zinc-50 py-20">
          <div className="container-fluid mx-auto">
            <div className="flex gap-2 lg:gap-0 flex-col lg:flex-row px-2 md:px-0 shadow-md shadow-gray-100">
              <div className="w-full lg:w-1/3 bg-gradient-to-br from-teal-800 to-cyan-700 rounded-tr rounded-br lg:rounded-tr-none lg:rounded-br-none rounded-tl rounded-bl p-6">
                <h1 className="md:text-3xl text-xl pb-4 text-white font-bold mt-4">Get in touch</h1>
                <p className="md:text-lg text-base text-white pb-10 leading-relaxed font-normal lg:pr-4">
                  Need a website, fullstack web app, or Shopify store development support? Share your requirement and
                  I will help you with planning, design improvements, development, and implementation.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="text-white">
                      <MdPhoneInTalk />
                    </div>
                    <p className="pl-2 text-white text-sm">+91 7660952680</p>
                  </div>
                  <div className="flex items-center">
                    <div className="text-white">
                      <MdOutlineMail />
                    </div>
                    <p className="pl-2 text-white text-sm">dovabhanu6@gmail.com</p>
                  </div>
                  <div className="flex items-start">
                    <div className="text-white">
                      <GrMapLocation className="mt-1" />
                    </div>
                    <p className="pl-2 text-white text-sm">Avanigadda (AP-521121)</p>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-2/3 bg-teal-100/60 p-1 lg:p-2 rounded-tl rounded-bl lg:rounded-tl-none lg:rounded-bl-none rounded-tr rounded-br">
                <div className="bg-white p-10 h-fit rounded-tr rounded-br">
                  {errorMessage && (
                    <div className="mb-4 p-3 rounded-md text-sm font-semibold bg-red-50 text-red-700 border border-red-200">
                      {errorMessage}
                    </div>
                  )}

                  <h1 className="text-xl md:text-3xl text-gray-800 font-extrabold mb-6">Project Details</h1>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div>
                      <label className="text-gray-800 text-xs font-semibold leading-tight tracking-normal">Full Name</label>
                      <input
                        {...register("fullName")}
                        className="focus:outline-none focus:border focus:border-teal-700 font-normal w-full md:w-64 h-10 flex items-center pl-3 text-sm border-gray-300 rounded border"
                        type="text"
                        placeholder="Enter Your Name"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-gray-800 text-xs font-semibold leading-tight tracking-normal">Email</label>
                      <input
                        {...register("email")}
                        className="focus:outline-none focus:border focus:border-teal-700 font-normal w-full md:w-64 h-10 flex items-center pl-3 text-sm border-gray-300 rounded border"
                        type="email"
                        placeholder="Enter Your Email"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-gray-800 text-xs font-semibold leading-tight tracking-normal">Phone</label>
                      <input
                        {...register("phone")}
                        className="focus:outline-none focus:border focus:border-teal-700 font-normal w-full md:w-64 h-10 flex items-center pl-3 text-sm border-gray-300 rounded border"
                        type="text"
                        placeholder="+91 Enter 10 Digits"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-col">
                      <label className="text-xs font-semibold text-gray-800">Message</label>
                      <textarea
                        {...register("message")}
                        required
                        className="border-gray-300 border mb-4 rounded py-2 text-sm outline-none resize-none px-3 focus:border focus:border-teal-700"
                        rows={5}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="focus:outline-1 font-bold outline-teal-700 bg-teal-700 transition duration-150 ease-in-out hover:bg-teal-900 rounded text-white px-14 py-3 text-sm leading-6 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isLoading ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      {isLoading && (
        <div className="fixed inset-0 z-100 bg-white/80 backdrop-blur-sm flex items-center justify-center">
          <div className="text-center space-y-3">
            <FaSpinner className="h-10 w-10 text-teal-600 animate-spin mx-auto" />
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-800">Sending Your Message...</p>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm">
          <div className="relative bg-white rounded-md shadow-2xl max-w-sm w-full p-8 text-center animate-in fade-in zoom-in duration-300">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 transition-colors"
            >
              <IoClose className="text-xl" />
            </button>

            <div className="flex justify-center mb-4">
              <div className="bg-teal-100 p-3 rounded-full">
                <FaCheckCircle className="text-teal-600 text-4xl" />
              </div>
            </div>

            <h3 className="text-xl font-bold text-zinc-800 mb-2">Message Sent!</h3>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Message sent successfully! We&apos;ll get back to you soon.
            </p>

            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-3 rounded-md transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
