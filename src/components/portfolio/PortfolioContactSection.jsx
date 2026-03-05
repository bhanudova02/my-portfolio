import { useRef, useState } from "react";
import { GrMapLocation } from "react-icons/gr";
import { MdOutlineMail, MdPhoneInTalk } from "react-icons/md";
import { IoClose } from "react-icons/io5";

export default function PortfolioContactSection() {
  const formRef = useRef(null);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsLoading(true);

    window.setTimeout(() => {
      setIsLoading(false);
      setShowModal(true);
      if (formRef.current) {
        formRef.current.reset();
      }
    }, 700);
  };

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit}>
        <div id="contact" className="bg-gray-50 py-20">
          <div className="container-fluid mx-auto">
            <div className="flex gap-2 lg:gap-0 flex-col lg:flex-row px-2 md:px-0 shadow-md shadow-gray-100">
              <div className="w-full lg:w-1/3 bg-indigo-900 rounded-tr rounded-br lg:rounded-tr-none lg:rounded-br-none rounded-tl rounded-bl p-6">
                <h1 className="md:text-3xl text-xl pb-4 text-white font-bold mt-4">Get in touch</h1>
                <p className="md:text-lg text-base text-white pb-10 leading-relaxed font-normal lg:pr-4">
                  I provide front-end development support. Skilled in HTML5, CSS3, JavaScript (ES6), TypeScript,
                  Bootstrap, Tailwind CSS, Shadcn UI, DaisyUI, ReactJS, and NextJS. I build clean, responsive
                  designs and offer reliable support for your projects.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="text-white">
                      <MdPhoneInTalk />
                    </div>
                    <p className="pl-2 text-white text-sm">+91 6302715653</p>
                  </div>
                  <div className="flex items-center">
                    <div className="text-white">
                      <MdOutlineMail />
                    </div>
                    <p className="pl-2 text-white text-sm">bhanudova02@gmail.com</p>
                  </div>
                  <div className="flex items-start">
                    <div className="text-white">
                      <GrMapLocation className="mt-1" />
                    </div>
                    <p className="pl-2 text-white text-sm">Avanigadda (AP-521121)</p>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-2/3 bg-gray-200 p-1 lg:p-2 rounded-tl rounded-bl lg:rounded-tl-none lg:rounded-bl-none rounded-tr rounded-br">
                <div className="bg-white p-10 h-fit rounded-tr rounded-br">
                  <h1 className="text-xl md:text-3xl text-gray-800 font-extrabold mb-6">Enter Details</h1>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div>
                      <label className="text-gray-800 text-xs font-semibold leading-tight tracking-normal">Full Name</label>
                      <input
                        className="focus:outline-none focus:border focus:border-indigo-700 font-normal w-full md:w-64 h-10 flex items-center pl-3 text-sm border-gray-300 rounded border"
                        type="text"
                        placeholder="Enter Your Name"
                        name="Full_Name"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-gray-800 text-xs font-semibold leading-tight tracking-normal">Email</label>
                      <input
                        className="focus:outline-none focus:border focus:border-indigo-700 font-normal w-full md:w-64 h-10 flex items-center pl-3 text-sm border-gray-300 rounded border"
                        type="email"
                        placeholder="Enter Your Email"
                        name="Email"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-gray-800 text-xs font-semibold leading-tight tracking-normal">Phone</label>
                      <input
                        className="focus:outline-none focus:border focus:border-indigo-700 font-normal w-full md:w-64 h-10 flex items-center pl-3 text-sm border-gray-300 rounded border"
                        type="text"
                        placeholder="+91 Enter 10 Digits"
                        name="Phone"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-col">
                      <label className="text-xs font-semibold text-gray-800">Message</label>
                      <textarea
                        required
                        className="border-gray-300 border mb-4 rounded py-2 text-sm outline-none resize-none px-3 focus:border focus:border-indigo-700"
                        rows={5}
                        name="Message"
                      />
                    </div>
                    <button
                      type="submit"
                      className="focus:outline-1 font-bold outline-lime-700 bg-gray-600 transition duration-150 ease-in-out hover:bg-zinc-800 rounded text-white px-14 py-3 text-sm leading-6"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      {isLoading && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
          <div className="w-12 h-12 border-4 border-t-transparent rounded-full animate-spin border-blue-500" />
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
          <div className="bg-white px-4 text-center py-6 rounded-lg shadow-md relative w-[80%] md:w-[40%] lg:w-[25%]">
            <h2 className="text-base font-bold">Message Sent Successfully</h2>
            <p className="text-sm">
              Thanks for reaching out! I&apos;ll get back to you within the next 24 hours.
              <span className="text-green-600 font-bold text-xl">{' '}#</span>
            </p>
            <button
              type="button"
              className="bg-rose-500 absolute top-3 right-3 text-white hover:cursor-pointer hover:bg-lime-400 font-bold rounded-full inline-flex items-center text-sm"
              onClick={() => setShowModal(false)}
            >
              <IoClose className="text-lg" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
