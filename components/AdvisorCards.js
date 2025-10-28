"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function AdvisorCards() {
  return (
    <>
      <section>
        <div className="container mx-auto font-questrial">
          <div className="text-center mb-5">
            <h2 className="text-[#18bfa5] text-[24px] font-bold font-questrial">
              Get Your Financial Advisor
            </h2>
          </div>
          <div className="text-center mb-20">
            <h2 className="text-[#122f28] text-[30px] font-bold font-questrial">
              Simple Steps to Access Our Team
            </h2>
          </div>
        </div>
      </section>

      <section className="relative mb-5 font-questrial">
  
  <div
    className="relative bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: "url('/img/about-bottom-bg.jpg')" }}
  >
    <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]" />

    <div className="relative z-10 mx-auto  px-4 sm:px-6 pt-10 sm:pt-14 md:pt-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

  
        <article className="group relative rounded-2xl bottom-25 shadow-xl">
         
          <div className="aspect-[16/9]">
            <img
              src="https://wisefin.com.au/wp-content/uploads/elementor/thumbs/general_query-pvm89leww81h1kdu4yu58pewqu7ud8gcm6pbpptp9k.jpg"
              alt="Financial graph"
              className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="
             relative left-[7%] -top-10 sm:-bottom-7
            w-[90%]  bg-[#F6EED8] rounded-2xl shadow-xl
            px-6 sm:px-8 py-5 text-center transition-all duration-300
            group-hover:scale-[1.03]
          ">
            <h3 className="text-[20px] xl:text-[22px] font-bold tracking-wide text-[#122f28] transition-colors group-hover:text-[#18BFA5]">
              CONTACT US
            </h3>
            <p className="mt-2 text-sm text-[#122f28]
                          opacity-0 max-h-0 overflow-hidden
                          transition-all duration-500 ease-in-out
                          group-hover:opacity-100 group-hover:max-h-[200px]">
              Get in touch with us and understand your needs and requirements.
            </p>
          </div>
        </article>

        <article className="group relative rounded-2xl bottom-25  shadow-xl">
          <div className="aspect-[16/9]">
            <img
              src="https://wisefin.com.au/wp-content/uploads/elementor/thumbs/financial-statistics-e1640470507722-1-pvf0uef0xfdyqi32h1s8ef367dx1wahzxgrt7553jc.jpg"
              alt="Busy financier"
              className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="
             relative left-[7%] -top-10 sm:-bottom-7
            w-[90%] bg-[#F6EED8] rounded-2xl shadow-xl
            px-6 sm:px-8 py-5 text-center transition-all duration-300
            group-hover:scale-[1.03]
          ">
            <h3 className="text-[20px] xl:text-[22px] font-bold tracking-wide text-[#122f28] transition-colors group-hover:text-[#18BFA5]">
              GET ADVICE
            </h3>
            <p className="mt-2 text-sm text-[#122f28]
                          opacity-0 max-h-0 overflow-hidden
                          transition-all duration-500 ease-in-out
                          group-hover:opacity-100 group-hover:max-h-[200px]">
              Speak to one of our financial advisors to customize your plan.
            </p>
          </div>
        </article>

        <article className="group relative bottom-25 rounded-2xl  shadow-xl">
          <div className="aspect-[16/9]">
            <img
              src="https://wisefin.com.au/wp-content/uploads/elementor/thumbs/easy-ways-to-grow-your-weal-pvm888jb0u6k9ucu2dpjn1qxuswr8z2b3gs2rbu694.jpg"
              alt="Office work"
              className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="
             relative left-[7%] -top-10 sm:-bottom-7
            w-[90%]  bg-[#F6EED8] rounded-2xl shadow-xl
            px-6 sm:px-8 py-5 text-center transition-all duration-300
            group-hover:scale-[1.03]
          ">
            <h3 className="text-[20px] xl:text-[22px] font-bold tracking-wide text-[#122f28] transition-colors group-hover:text-[#18BFA5]">
              GROW YOUR WEALTH
            </h3>
            <p className="mt-2 text-sm text-[#122f28]
                          opacity-0 max-h-0 overflow-hidden
                          transition-all duration-500 ease-in-out
                          group-hover:opacity-100 group-hover:max-h-[200px]">
              Have our financial advisors with you and grow your wealth.
            </p>
          </div>
        </article>

      </div>
    </div>
  </div>
</section>

    </>
  );
}
