"use client";
import { useState } from "react";
import { Mail, Phone } from "lucide-react";

function FormRow({ label, id, required, children }) {
  return (
    <label htmlFor={id} className="block">
      <div className="mb-2 pl-1 text-[16px] text-[#dfeadf]">
        {label} {required && <span className="text-[#ff6b6b]">*</span>}
      </div>
      {children}
    </label>
  );
}

export default function ServicesSidebar() {
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState(null); 

  async function onSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setMsg(null);

    try {
      const form = e.currentTarget;
      const payload = {
        fullName: form.fullName.value.trim(), 
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        message: form.message.value.trim(),
      };

      if (!payload.fullName || !payload.email || !payload.message) {
        setMsg({ type: "error", text: "Please fill in Full Name, Email, and Message." });
        setSubmitting(false);
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload), 
      });

      const json = await res.json().catch(() => ({}));

      if (res.ok) {
        setMsg({ type: "success", text: "Message sent successfully!" });
        form.reset();
      } else {
        setMsg({ type: "error", text: json?.message || "There was an error sending your message." });
      }
    } catch (err) {
      console.error("Sidebar contact error:", err);
      setMsg({ type: "error", text: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section>
        <div className="bg-[#16332e] rounded-[0_0_40px_0] w-full mb-40">
          <h2 className="text-[25px] p-4 text-[#18bfa5]  border-b border-[#18bfa5]">
            Our Services
          </h2>
          <div className="flex flex-col text-[18px] px-5 ">
            <h2 className="p-4 text-white hover:text-[#18bfa5]  border-b border-[#18bfa5]">
              Wealth Creation and Management​
            </h2>
            <h2 className="p-4 text-white hover:text-[#18bfa5]  border-b border-[#18bfa5]">
              Self-Managed Super Fund​
            </h2>
            <h2 className="p-4 text-white hover:text-[#18bfa5]  border-b border-[#18bfa5]">
              Retirement Planning​
            </h2>
            <h2 className="p-4 text-white hover:text-[#18bfa5]  border-b border-[#18bfa5]">
              Insurance Advice​
            </h2>
            <h2 className="p-4 text-white hover:text-[#18bfa5]  border-b border-[#18bfa5]">
              Superannuation Advisor​
            </h2>
            <h2 className="p-4 text-white hover:text-[#18bfa5]">
              Property Investment Advice​
            </h2>
          </div>
        </div>
      </section>

      <section>
        <div className="bg-[#16332e] rounded-[0_0_40px_0] w-full px-5 pb-10 mb-10 pt-8 shadow-[inset_0_0_0_1px_rgba(0,0,0,.15)]">
          <h2 className="text-[25px]  font-bold text-[#18bfa5] mb-8 pl-1">
            Contact With Us
          </h2>

          <div className="px-4 py-6 sm:px-6 sm:py-8 shadow-[inset_0_0_32px_rgba(0,0,0,.25)]">
            <form onSubmit={onSubmit} className="space-y-7">
              <FormRow label="Full Name" id="fullName" required>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  className="block w-full rounded-md border border-transparent bg-[#ecefdc] px-4 py-4 text-[#183730] placeholder:text-[#819191] outline-none focus:ring-2 focus:ring-[#2bd7bc]"
                  placeholder=""
                />
              </FormRow>

              <FormRow label="E-mail" id="email" required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="block w-full rounded-md border border-transparent bg-[#ecefdc] px-4 py-4 text-[#183730] placeholder:text-[#819191] outline-none focus:ring-2 focus:ring-[#2bd7bc]"
                />
              </FormRow>

              <FormRow label="Phone Number" id="phone">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="block w-full rounded-md border border-transparent bg-[#ecefdc] px-4 py-4 text-[#183730] placeholder:text-[#819191] outline-none focus:ring-2 focus:ring-[#2bd7bc]"
                />
              </FormRow>

              <FormRow label="Message" id="message" required>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Type here..."
                  className="block w-full rounded-md border border-transparent bg-[#ecefdc] px-4 py-4 text-[#183730] placeholder:text-[#819191] outline-none focus:ring-2 focus:ring-[#2bd7bc] resize-none"
                />
              </FormRow>

              {msg && (
                <p
                  className={
                    msg.type === "success"
                      ? "text-green-500 font-semibold"
                      : "text-red-500 font-semibold"
                  }
                >
                  {msg.text}
                </p>
              )}

              <hr className="border-white/30" />

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-[0_0_40px_0] bg-[#3fc5a9] px-8 py-4 text-lg font-semibold tracking-wide text-white transition hover:bg-[#4fd1b7] disabled:opacity-60"
                >
                  {submitting ? "SENDING..." : "SUBMIT"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section>
        <div
          className="relative bg-cover bg-center rounded-[0_0_40px_0] bg-no-repeat p-4"
          style={{ backgroundImage: "url('/img/Footer-bg.webp')" }}
        >
          <div className="absolute inset-0 bg-[#16332E]/90 rounded-[0_0_40px_0]"></div>
          <div className="relative z-10">
            <h2 className="text-[25px] font-bold text-white mb-5">Have Any Question?</h2>
            <p className="text-[#b3b3b3] mb-5">
              We encourage you to call us or drop a mail for enquires.
            </p>
            <p className="flex items-center gap-2 text-white text-[16px] mb-5 font-bold ">
              <Phone className="text-[#18bfa5] w-4 h-4" /> (03) 97939815
            </p>
            <p className="flex items-center gap-2 text-white text-[16px] mb-5 font-bold ">
              <Mail className="text-[#18bfa5] w-4 h-4" /> Info@wisefin.com.au
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
