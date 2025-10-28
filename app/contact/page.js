"use client";

import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    isNewClient: "", // "Yes" | "No"
    message: "",
  });
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'sending' | 'success' | 'error' | null
  const [errorText, setErrorText] = useState("");

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    // Radios/inputs all handled uniformly:
    setFormData((prev) => ({
      ...prev,
      [name]: type === "radio" ? value : value,
    }));
  };

  const validate = () => {
    if (!formData.name.trim()) return "Name is required.";
    if (!formData.email.trim()) return "Email is required.";
    // (basic email shape)
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) return "Enter a valid email.";
    if (!formData.service) return "Please choose a service.";
    if (!formData.isNewClient) return "Please select whether you are a new client.";
    if (!formData.message.trim()) return "Message is required.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorText("");
    const v = validate();
    if (v) {
      setErrorText(v);
      return;
    }
    setSubmissionStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmissionStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          isNewClient: "",
          message: "",
        });
      } else {
        const j = await res.json().catch(() => ({}));
        setSubmissionStatus("error");
        setErrorText(j?.message || "There was an error sending your message. Please try again or contact us directly.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setSubmissionStatus("error");
      setErrorText("Network error. Please try again.");
    }
  };

  return (
    <main id="main" className="site-main bg-[#fff7df] font-questrial">
      {/* Header / Hero */}
      <section
        className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
        style={{ backgroundImage: "url('/img/general_query.jpg')" }}
      >
        <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl font-bold font-questrial">Contact Us</h1>
        </div>
      </section>

      {/* Body */}
      <section className="p-10">
        <div className="mx-auto grid xl:[grid-template-columns:55%_45%]">
          {/* Left: Info (your existing content) */}
          <div className="w-[80%] mx-auto">
            <h2 className="text-[25px] text-[#18bfa5] font-bold mb-5">Contact With Us</h2>
            <h2 className="text-[25px] md:text-[44px] text-[#16332e] font-bold mb-5">
              Get In Touch With Wise Finance Advisor
            </h2>
            <p className="text-[#16332e] mb-5">We encourage you to call us or drop a mail for enquires.</p>

            <div className="mx-auto grid md:grid-cols-2 gap-5">
              {/* Visit Us 1 */}
              <div className="mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className="items-center mx-auto mb-5" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <h2 className="text-[20px] md:text-[30px] text-[#16332e] text-center font-bold mb-5">Visit Us</h2>
                <div className="mx-auto grid md:grid-cols-1 gap-4">
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Phone: 0387267980</p>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Location: 18 Mason Street, Dandenong, VIC 3175</p>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Email: Info@wisefin.com.au</p>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className="items-center mx-auto mb-5" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                  <path d="M12 7v5l4 2" />
                </svg>
                <h2 className="text-[20px] md:text-[30px] text-[#16332e] text-center font-bold mb-5">Working Hours</h2>
                <div className="mx-auto grid md:grid-cols-1 gap-4">
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Mon - Fri : 08.30 AM - 5.00 PM</p>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Sat - Sun : Closed</p>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Special Holidays : Closed</p>
                  </div>
                </div>
              </div>

              {/* Visit Us 2 */}
              <div className="items-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className="items-center mx-auto mb-5" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <h2 className="text-[20px] md:text-[30px] text-[#16332e] text-center font-bold mb-5">Visit Us</h2>
                <div className="mx-auto grid md:grid-cols-1 gap-4">
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Phone: 0387267980</p>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Location : Unit 1/34 Hightech Place, Lilydale, Vic 3140</p>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Email: Info@wisefin.com.au</p>
                  </div>
                </div>
              </div>

              {/* Visit Us 3 */}
              <div className="items-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className="items-center mx-auto mb-5" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <h2 className="text-[20px] md:text-[30px] text-[#16332e] text-center font-bold mb-5">Visit Us</h2>
                <div className="mx-auto grid md:grid-cols-1 gap-4">
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Phone: 0387267980</p>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Location : Level 27, 101 Collins Street, Melbourne, Vic 3000</p>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18bfa5" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#122F28] transition duration-200"><circle cx="12.1" cy="12.1" r="1" /></svg>
                    <p className="text-[#16332e] text-[16px]">Email: Info@wisefin.com.au</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="rounded-[0_0_40px_0] shadow-xl">
            <div className="p-8 rounded-[0_0_40px_0]">
              <form className="space-y-7" onSubmit={handleSubmit}>
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block mb-2 text-[18px]">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border border-[#18bfa5] bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-[#2bd7bc]"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block mb-2 text-[18px]">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border border-[#18bfa5] bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-[#2bd7bc]"
                    />
                  </div>
                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block mb-2 text-[18px]">Phone No</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border border-[#18bfa5] bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-[#2bd7bc]"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Service page*/}
                  <div>
                    <label htmlFor="service" className="block mb-2 text-[18px]">
                      Choose Your Services <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full appearance-none border border-[#18bfa5] bg-transparent px-4 py-3 pr-10 outline-none focus:ring-2 focus:ring-[#18bfa5]"
                      >
                        <option value="" disabled>Select Service</option>
                        <option value="Wealth Creation & Management">Wealth Creation & Management</option>
                        <option value="Self-Managed Super Fund">Self-Managed Super Fund</option>
                        <option value="Retirement Planning">Retirement Planning</option>
                        <option value="Insurance Advice">Insurance Advice</option>
                        <option value="uperannuation Adviso">Superannuation Advisor</option>
                        <option value="Property Investment Advice">Property Investment Advice</option>
                      </select>
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64c3a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  {/* New Client (radio) */}
                  <fieldset>
                    <legend className="mb-2 text-[18px]">
                      New Client? <span className="text-red-500">*</span>
                    </legend>
                    <div className="flex items-center gap-6">
                      <label className="inline-flex items-center gap-2">
                        <input
                          type="radio"
                          name="isNewClient"
                          value="Yes"
                          checked={formData.isNewClient === "Yes"}
                          onChange={handleChange}
                          className="h-5 w-5 border border-[#18bfa5] focus:ring-[#2bd7bc]"
                          required
                        />
                        <span>Yes</span>
                      </label>
                      <label className="inline-flex items-center gap-2">
                        <input
                          type="radio"
                          name="isNewClient"
                          value="No"
                          checked={formData.isNewClient === "No"}
                          onChange={handleChange}
                          className="h-5 w-5 border border-[#18bfa5] focus:ring-[#2bd7bc]"
                          required
                        />
                        <span>No</span>
                      </label>
                    </div>
                  </fieldset>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block mb-2 text-[18px]">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full border border-[#18bfa5] bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-[#2bd7bc]"
                  />
                </div>

                {/* Inline errors/status */}
                {errorText && <p className="text-red-600 font-semibold">{errorText}</p>}
                {submissionStatus === "sending" && <p className="text-blue-500">Sending message...</p>}
                {submissionStatus === "success" && (
                  <p className="text-green-600 font-bold">Message sent successfully! We'll be in touch soon.</p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submissionStatus === "sending"}
                  className="inline-flex items-center justify-center bg-[#3fc5a9] px-6 py-3 text-white font-semibold tracking-wide hover:bg-[#34bba0] disabled:opacity-60"
                >
                  {submissionStatus === "sending" ? "Submitting..." : "Submit"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
