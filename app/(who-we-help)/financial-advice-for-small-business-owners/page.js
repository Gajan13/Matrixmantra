"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"
import TestimonialsSection from  "../../../components/Testimonials"

export default function financial_advice_for_small_business_owners() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "How can I raise capital to fund my business?",
        a: (
            <p>
                Many small business owners are looking for ways to fund their businesses, and they may be wondering how to best raise capital. A financial advisor can help small business owners understand their options for raising capital, such as through loans, grants, or investments, and assist them in developing a plan for acquiring the funds they need.
            </p>
        ),
        },
        {
        q: "How can I minimize taxes on my business income?",
        a: (
            <p>
                Small business owners may be interested in finding ways to minimize the amount of taxes they pay on their business income. A financial advisor can help small business owners understand their options for minimizing taxes, such as through tax deductions and credits, and assist them in developing a tax strategy that aligns with their business goals.
            </p>
        ),
        },
        {
        q: "How can I make the most of my financial resources as a small business owner?",
        a: <p>Many small business owners are looking for ways to make the most of their financial resources and may be wondering how to best allocate their funds to support the growth and success of their businesses. A financial advisor can help small business owners understand their options for maximizing their financial resources and assist them in making informed financial decisions.</p>,
        },
        {
        q: "How can I protect my business from financial risks?",
        a: (
            <p>
                Many small business owners are concerned about protecting their businesses from financial risks, such as market volatility or unexpected expenses. A financial advisor can help small business owners understand their options for managing and mitigating risk, such as through insurance or contingency planning.
            </p>
        ),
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
                <h1 className="text-5xl font-bold font-questrial">Financial Advice  For Small Business Owners</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Financial Advice For Small Business Owners</h2>
                            <p className="mb-4">
                                Are you a <a href="https://tascs.com.au/service-small-to-medium-business-advisory" className="text-blue-700">small business</a> owner or an executive? Do you face multiple financial challenges in addition to your work obligations? Your extremely busy professional life may leave little time for your financial affairs, which is a risk because such matters require careful attention. For this reason, Wise financial advisors provide expert financial advice to business owners.
                            </p>
                            <p className="mb-10">
                                The difficulties you face do not have to fit a predefined profile. For example, the overlap of personal and business finances may cause complications. Or perhaps you are having difficulty balancing risk in your business and investment portfolio. Whether you own a new or established business, our experts can provide financing planning for business owners in a variety of areas.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Need Specialist Financial Advice For Small Business Owners?</h2>
                            <p className="mb-4">
                                You work hard as a business owner to build a successful enterprise. Clients, suppliers, and employees all benefit from your positive contribution. But why should this come at the expense of making a contribution to yourself and your family? That doesn’t have to be the case, and that’s where Wise financial advisors come in.
                            </p>
                            <p className="mb-10">
                                We offer <a href="/" className="text-blue-700">financial advice</a> to small business owners, entrepreneurs, and self-employed individuals. All of our services are tailored to your specific set of circumstances and goals. Do you want to know how to best pass on your wealth? Are you unsure which tax breaks are available to you? Do you intend to retire soon? These are just a few of the questions that our team of experts can answer.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">How Wise Financial Advisors Help Small Business Owners?</h2>
                            <p className="mb-8">
                                When it comes to the finances of business owners, there are two main factors to consider: growth and preservation.
                            </p>
                            <p className="mb-6 font-bold">
                                Growth
                            </p>
                            <ul className="mb-6">
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Cash management is the management of cash and debt.</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Tax planning entails identifying tax efficiencies.</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Keeping and attracting key personnel</p>
                                </li>
                            </ul>
                            <p className="mb-6 font-bold">
                                Preservation
                            </p>
                            <ul className="mb-6">
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Investment — either internal or external to the business</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Risk management and insurance planning</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Corporate tax planning</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Tax-avoidance strategies for passive income</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Planning for Succession/Exit</p>
                                </li>
                            </ul>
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