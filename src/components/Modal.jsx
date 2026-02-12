import { useEffect, useMemo, useRef, useState } from "react";
import { BsClipboard2CheckFill } from "react-icons/bs";
import { FiClipboard } from "react-icons/fi";
import { IoIosClose } from "react-icons/io";
export default function Modal({ fileName, mainCode, onClose }) {
    const [fileCopied, setFileCopied] = useState(false);
    const [codeCopied, setCodeCopied] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const timeoutsRef = useRef([]);

    const formattedCode = useMemo(() => {
        if (!mainCode) return "";
        const lines = String(mainCode).replace(/\r\n/g, "\n").split("\n");
        while (lines.length && lines[0].trim() === "") lines.shift();
        while (lines.length && lines[lines.length - 1].trim() === "") lines.pop();
        const indents = lines
            .filter((line) => line.trim().length > 0)
            .map((line) => line.match(/^ */)?.[0].length ?? 0);
        const minIndent = indents.length ? Math.min(...indents) : 0;
        return lines.map((line) => line.slice(minIndent)).join("\n");
    }, [mainCode]);

    useEffect(() => {
        // Disable scroll
        document.body.style.overflow = "hidden";
        // Enable scroll when modal close / unmount
        return () => {
            document.body.style.overflow = "auto";
            timeoutsRef.current.forEach((id) => clearTimeout(id));
            timeoutsRef.current = [];
        };
    }, []);

    const copyToClipboard = async (text, type) => {
        if (!text) return;
        try {
            await navigator.clipboard.writeText(text);
            if (type === "file") setFileCopied(true);
            if (type === "code") setCodeCopied(true);
            setToastMessage(type === "file" ? "File name copied" : "Code copied");
            const timeoutId = setTimeout(() => {
                if (type === "file") setFileCopied(false);
                if (type === "code") setCodeCopied(false);
            }, 2000);
            timeoutsRef.current.push(timeoutId);
            const toastTimeoutId = setTimeout(() => {
                setToastMessage("");
            }, 2000);
            timeoutsRef.current.push(toastTimeoutId);
        } catch {
            // no-op: keep UI unchanged on failure
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center">
            {toastMessage ? (
                <div className="fixed top-5 right-6 z-60">
                    <div className="bg-zinc-900 text-white text-sm font-medium px-4 py-3 rounded-sm shadow-lg border border-zinc-800 text-center toast-in">
                        {toastMessage}
                    </div>
                </div>
            ) : null}
            <div className="w-[90%] md:w-[60%] lg:w-[40%] bg-white h-[60%] md:h-[50%] lg:h-[85%] rounded-xs flex flex-col relative">

                <div className="flex justify-between px-4 pb-1.5 pt-2.5 border-b-2 border-zinc-100">
                    <div>
                        {!fileCopied ? (
                            <div
                                className="flex items-center gap-2 select-none border border-gray-200 cursor-pointer hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
                                title="Copy File Name"
                                onClick={() => copyToClipboard(fileName, "file")}
                            >
                                <div className="px-2 py-2 bg-gray-100 rounded-xs">
                                    <FiClipboard className="text-base text-gray-700" />
                                </div>
                                <h1 className="text-[12px] md:text-[15px] pr-2 font-semibold text-zinc-600 ">{fileName}</h1>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 select-none border border-gray-200 bg-gray-50" title="Copied">
                                <div className="px-2 py-2 bg-gray-100 rounded-xs">
                                    <BsClipboard2CheckFill className="text-base text-gray-700" />
                                </div>
                                <h1 className="text-[12px] md:text-[15px] pr-2 font-semibold text-zinc-600 ">Copied</h1>
                            </div>
                        )}
                    </div>

                    <button
                        className="border-2 px-1 border-gray-200 text-gray-600 hover:text-red-600 hover:border-red-300 cursor-pointer rounded-md active:scale-105 transition-all drop-shadow-blue-300"
                        onClick={onClose}
                    >
                        <IoIosClose className="text-2xl " />
                    </button>
                </div>

                {/* ✅ BODY TAKES REMAINING HEIGHT */}
                <div className="flex-1 overflow-y-auto ">
                    <pre className="whitespace-pre-wrap text-zinc-700 font-mono bg-gray-50 p-3 text-[11px]">
                        <code>{formattedCode}</code>
                    </pre>
                </div>

                <div className="border-t-2 border-zinc-100 pt-3 pb-2 px-3">
                    <div className="flex justify-end items-center gap-2 text-[12px] md:text-[14px] font-semibold">
                        <button
                            className="bg-gray-100 text-zinc-800 px-4 py-1.5 hover:bg-gray-200 hover:border-gray-300 cursor-pointer active:scale-105 transition-all duration-300 rounded-sm border border-gray-200"
                            onClick={onClose}
                        >
                            Close
                        </button>
                        <div>
                            {!codeCopied ? (
                                <button
                                    className="bg-zinc-800 text-white px-4 py-1.5 hover:bg-zinc-900 hover:shadow-md cursor-pointer active:scale-105 transition-all duration-300 rounded-sm border border-gray-200"
                                    onClick={() => copyToClipboard(formattedCode, "code")} title="Copy Main Code"
                                >
                                    <span className="flex items-center gap-1"><FiClipboard className="text-sm md:text-base text-gray-50" /> Copy Code </span>
                                </button>
                            ) : (
                                <button className="bg-zinc-800 text-white px-4 py-1.5 hover:bg-zinc-900 hover:shadow-md cursor-pointer active:scale-105 transition-all duration-300 rounded-sm border border-gray-200">
                                    <span className="flex items-center gap-1"><BsClipboard2CheckFill className="text-sm md:text-base text-gray-200" />Copied</span>
                                </button>
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </div>

    );
}
