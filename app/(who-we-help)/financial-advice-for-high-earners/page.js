"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"
import TestimonialsSection from  "../../../components/Testimonials"

export default function financial_advice_for_high_earners() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "How can I reduce my tax burden? ",
        a: (
            <p>
                High earners may be interested in finding ways to reduce the amount of taxes they pay, both in the short-term and over the long-term. A financial advisor can help identify strategies for minimizing taxes, such as taking advantage of tax deductions and credits, contributing to tax-advantaged accounts, and structuring investments in a tax-efficient manner.
            </p>
        ),
        },
        {
        q: "How can I maximize my charitable giving? ",
        a: (
            <p>
                High earners may be interested in finding ways to make a positive impact through charitable giving. A financial advisor can help high earners determine the most tax-efficient and effective strategies for charitable giving, such as making donations through a donor-advised fund or charitable trust.
            </p>
        ),
        },
        {
        q: "How can I manage my business and personal finances effectively?",
        a: <p>High earners who own businesses may have complex financial affairs, and they may be looking for ways to manage their finances effectively. A financial advisor can help high earners develop strategies for separating their business and personal finances and for optimizing their financial planning and management.</p>,
        },
    ];

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/service-top-bg.jpg')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">Financial Advice For High Earners</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Financial Advice For High Earners</h2>
                            <p className="mb-4">
                                If minor financial issues are ignored due to a lack of time, they can compound into a major headache. As a high-income earner, managing your income effectively can be much more difficult than for someone earning less. Without the right financial advice to guide you, you could be losing money by letting investments float or face a sudden drop in standard of living once you retire.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Why Financial Advice Is Important For High Earners?</h2>
                            <p className="mb-10">
                                In our experience working with high-income earners, we’ve discovered the following other common financial issues:
                            </p>
                            <ul className="mb-10">
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>They do not have enough time to effectively plan for their financial future.</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Not putting together a diverse investment portfolio</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Paying an excessive amount of tax that could easily be reduced</p>
                                </li>

                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Struggling to secure a future that will allow them to maintain their current standard of living after retirement</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Investing with a strategy that isn't designed to withstand market downturns</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>a lack of understanding about which investment option is best for them.</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5"> 
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>They don't have a clear picture of how they're doing financially.</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5"> 
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Concerned about not utilizing the wealth creation strategies available to them</p>
                                </li>
                            </ul>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">How We Can Help High-Income Earners?</h2>
                            <p className="mb-10">
                                Our approach to financial planning ensures that our recommendations are always in your best interests. Whether you’re looking to secure your retirement income, have some extra cash and aren’t sure where to invest it, or simply want to reduce your tax obligations, our team is <a href="/contact-us" className="text-blue-700">here</a> to help.
                            </p>
                            <p className="mb-4 font-bold">
                                Your financial advisors can assist you in the following ways:
                            </p>
                            <ul className="mb-10">
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Reduce your tax liabilities.</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Define what financial success means to you.</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Set specific objectives and a plan for achieving them.</p>
                                </li>

                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Make a retirement plan that checks all of the boxes.</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Create an investment strategy that is tailored to your specific requirements.</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Make sure you're making the most of your money.</p>
                                </li>
                            </ul>
                            <p className="mb-4">
                                Wise financial advisors believes that everyone has the right to professional financial advice. As a high-income earner, expert financial planning and structuring is even more important as we work with you to ensure you can maintain your lifestyle in retirement. With our team of expert financial advisors to guide you, creating your ideal financial future and growing your <a href="https://tascs.com.au/property-investment" className="text-blue-700">wealth</a> is simple.
                            </p>
                        </div>

                        <div>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5]">
                                Frequently Asked Questions
                            </h2>

                            {faqs.map((item, idx) => {
                                const isOpen = openIndex === idx;
                                const btnId = `faq-btn-${idx}`;
                                const panelId = `faq-panel-${idx}`;

                                return (
                                <div key={idx} className="md:w-[90%] mx-auto mb-5">
                                    <button
                                    id={btnId}
                                    aria-controls={panelId}
                                    aria-expanded={isOpen}
                                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                                    className={[
                                        "relative w-full text-left group",
                                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2bd7bc]/60",
                                        isOpen
                                        ? "bg-[#16332e] shadow-[0_6px_16px_rgba(0,0,0,0.25)]"
                                        : "bg-[#16332e] hover:bg-[#16332e]",
                                    ].join(" ")}
                                    >
                                    <span aria-hidden className="absolute inset-y-0 left-0  w-[35px]">
                                        <span className="absolute inset-0 bg-[#3a524e]/70" />
                                        <span className=" absolute right-[-48px] top-0 h-full w-12 bg-[#3a524e]/70 [clip-path:polygon(0_0,100%_50%,0_100%)]" />
                                    </span>

                                    <div className="relative md:pl-32 pl-25 pr-10 md:pr-14 py-5">
                                        <span className="text-white text-[16px]">{item.q}</span>
                                        <span
                                        aria-hidden
                                        className={[
                                            "absolute right-5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center text-white transition-transform duration-300",
                                            isOpen ? "rotate-180" : "rotate-0",
                                        ].join(" ")}
                                        >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            className="h-5 w-5"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                        </span>
                                    </div>
                                    </button>

                                    <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={btnId}
                                    className={[
                                        "overflow-hidden transition-[grid-template-rows,opacity] duration-400",
                                        isOpen
                                        ? "grid grid-rows-[1fr] opacity-100"
                                        : "grid grid-rows-[0fr] opacity-0",
                                    ].join(" ")}
                                    >
                                    <div className="min-h-0">
                                        <div className="pl-9 sm:pl-12 md:pl-16 lg:pl-20 pr-3 sm:pr-6 py-5 bg-transparent">
                                        <div className="text-base sm:text-[17px] leading-7">
                                            {item.a}
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                                );
                            })}
                        </div>   
                    </div>
                    <div className="">
                        <ServicesSidebar />
                    </div>
                </div>

            </section>
            <section>
                <TestimonialsSection />
            </section>
        </main>     
    )
}