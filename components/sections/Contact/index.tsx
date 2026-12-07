"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import type { ContactSectionData } from "../../types";

export default function ContactSection({ data }: { data: ContactSectionData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [topic, setTopic] = useState("");
  const [inquiryType, setInquiryType] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !email.trim() ||
      !phoneInput.trim() ||
      !topic.trim() ||
      !inquiryType.trim() ||
      !message.trim()
    ) {
      setError(data.error_required);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhoneInput("");
    setTopic("");
    setInquiryType("");
    setDropdownOpen(false);
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  const inputClass =
    "w-full rounded-lg bg-white border border-[#173F40]/18 focus:border-[#173F40] focus:outline-none px-4 py-3 text-sm text-[#122728] placeholder:text-[#6a7a78] transition-colors";

  return (
    <section className="py-14 sm:py-18 bg-[#F7F4ED]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Editorial Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#3c5758] mb-3">
                <span>{data.eyebrow}</span>
                <span className="w-12 h-px bg-[#173F40]/25" />
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#122728]">
                {data.title}{" "}
                <span className="italic font-medium text-[#173F40]">
                  {data.title_highlight}
                </span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#3f4c4a] leading-relaxed">
                {data.subtitle}
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-[#fbfaf7] border border-[#173F40]/12 p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#A8BDB0] text-[#173F40] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4b5856]">
                    {data.email_label}
                  </div>
                  <a
                    href={`mailto:${data.email}`}
                    className="text-sm font-semibold text-[#122728] hover:text-[#173F40]"
                  >
                    {data.email}
                  </a>
                </div>
              </div>

              <div className="rounded-xl bg-[#fbfaf7] border border-[#173F40]/12 p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#A8BDB0] text-[#173F40] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4b5856]">
                    {data.phone_label}
                  </div>
                  <a
                    href={data.phone_href}
                    className="text-sm font-semibold text-[#122728] hover:text-[#173F40]"
                  >
                    {data.phone}
                  </a>
                </div>
              </div>

              <div className="rounded-xl bg-[#fbfaf7] border border-[#173F40]/12 p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#A8BDB0] text-[#173F40] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4b5856]">
                    {data.location_label}
                  </div>
                  <div className="text-sm font-semibold text-[#122728]">
                    {data.location}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-2xl bg-[#fbfaf7] border border-[#173F40]/15 p-6 sm:p-8 shadow-sm flex flex-col justify-center"
          >
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 text-[#173F40] mx-auto" />
                <h2 className="font-serif text-2xl font-semibold text-[#122728]">
                  {data.success_title}
                </h2>
                <p className="text-sm text-[#3f4c4a] max-w-md mx-auto">
                  {data.success_message}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-3 rounded-lg bg-[#173F40] hover:bg-[#102e2f] text-white px-6 py-2.5 text-xs font-semibold cursor-pointer"
                >
                  {data.reset_button}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={data.name_placeholder}
                    aria-label={data.name_placeholder}
                    className={inputClass}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.email_placeholder}
                    aria-label={data.email_placeholder}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={phoneInput}
                    onChange={(e) =>
                      setPhoneInput(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder={data.phone_placeholder}
                    aria-label={data.phone_placeholder}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder={data.topic_placeholder}
                    aria-label={data.topic_placeholder}
                    className={inputClass}
                  />
                </div>
                <div ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    aria-label={data.inquiry_placeholder}
                    className={`w-full rounded-lg bg-white border px-4 py-3 text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      dropdownOpen
                        ? "border-[#173F40]"
                        : "border-[#173F40]/18 hover:border-[#173F40]/45"
                    }`}
                  >
                    <span
                      className={
                        inquiryType
                          ? "text-[#122728] font-medium"
                          : "text-[#6a7a78]"
                      }
                    >
                      {inquiryType || data.inquiry_placeholder}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#173F40]/75 shrink-0 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="listbox"
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 right-0 mt-1.5 z-30 rounded-xl bg-[#fbfaf7] border border-[#173F40]/18 shadow-xl p-1.5 space-y-1"
                      >
                        {data.inquiry_options.map((opt) => {
                          const isSelected = inquiryType === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setInquiryType(opt);
                                setDropdownOpen(false);
                              }}
                              className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#173F40] text-white font-semibold"
                                  : "text-[#122728] hover:bg-[#A8BDB0]/25"
                              }`}
                            >
                              <span>{opt}</span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-white shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={data.message_placeholder}
                  aria-label={data.message_placeholder}
                  className={`${inputClass} resize-none`}
                />
                {error && (
                  <p className="text-xs font-medium text-[#173F40]">{error}</p>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#173F40] hover:bg-[#102e2f] text-white px-6 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{data.submit_button}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
