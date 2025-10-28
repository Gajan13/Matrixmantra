"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"

export default function personal_insurance_advisor_melbourne() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "What does a personal insurance advisor do?",
        a: (
            <p>
                Personal insurance advisor helps you to select the best suitable insurance policies for your needs. They can explain the policy in detail mentioning: what are the circumstances covered, how much is covered, and many more details.
            </p>
        ),
        },
        {
        q: "Does life insurance really pay out?",
        a: <p>
                In general, yes. When the policyholder dies, has a traumatic or Total and Permanent Injury or illness most life insurance policies pay out the full-face value of the policy to the beneficiary.
            </p>
        },
        {
        q: "Should I have income protection insurance?",
        a: (
            <p>
                Income protection insurance assist you to maintain up to 75% of your current income . It can be very useful if you are self-employed or own a small business and do not have sick or annual leave. If you are an employee it can help extend financial assistance past any sick or annual or long service leave you may be able to use.
            </p>
        ),
        },
        {
        q: "When can I claim income protection insurance?",
        a: (
            <p>
                In most cases, members have a 90-day waiting period (this is the default waiting period), unless you apply to change this to a shorter waiting period of either 14, 30- or 60-days.
            </p>
        ),
        },
    ];

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/financial-advisor-top-bg.webp')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">Personal Insurance Advisor Melbourne</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Personal Insurance Advice</h2>
                            <p className="mb-10">
                                As you consider the most important things to protect in your life, such as your family, your future, and your lifestyle, it is important to have a plan in place to cover you during times of unexpected events. By having the right plan, you can ensure that you have the right amount of insurance with the right policies that are suitable for you and your family’s circumstances.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Types of Personal Insurance Available</h2>
                            <h2 className="mb-4 font-bold text-[20px] text-[#18bfa5] ">Life Insurance</h2>
                            <p className="mb-8">
                                We are all aware that life is full of unexpected surprises. A loved one’s death can place an enormous emotional and financial strain on a family. In the event of death, life insurance pays out a lump sum. This protects loved ones and helps to pay off any outstanding debts, such as a mortgage or investments. There should also be enough for your family to continue living their lives without financial stress.
                            </p>
                            <h2 className="mb-4 font-bold text-[20px] text-[#18bfa5] ">Income protection insurance</h2>
                            <p className="mb-4">
                                Your most valuable asset may be your ability to generate income. Your primary responsibility is to provide for yourself or your family. Income protection insurance is one of the most important insurance policies available. It is intended to replace your income if you are unable to work due to illness or injury.
                            </p>
                            <p className="mb-8">
                                You can obtain income protection insurance in a variety of ways, whether you invest through your super or out of your own pocket. We can assist you in determining the best type of income protection insurance for your needs. It may also be tax deductible to you.
                            </p>
                            <h2 className="mb-4 font-bold text-[20px] text-[#18bfa5] ">Trauma Insurance – Critical Illness Cover</h2>
                            <p className="mb-4">
                                Trauma insurance is intended to protect you and your family from the financial consequences of serious illness or trauma by providing a lump sum payment that can be used to relieve financial burdens during this stressful time. Some of the common health conditions covered by Critical Illness Insurance are: Heart attack, Stoke, Organ failure, Cancers and tumors, Alzheimer’s disease / Dementia, and Deafness / blindness.
                            </p>
                            <p className="mb-8">
                                Trauma insurance provides a tax-free lump sum to help with school fees, medical costs, home loans, childcare, and other expenses, allowing you to focus your energy on getting better rather than worrying about money.
                            </p>
                            <h2 className="mb-4 font-bold text-[20px] text-[#18bfa5] ">Total & Permanent Disability insurance</h2>
                            <p className="mb-20">
                                Serious illness or accidents can devastate a family’s finances and quality of life. Total & Permanent Disability (TPD) insurance policy can protect yourself and your loved ones even if you are unable to work again. TPD insurance policy can cover medical expenses, lost wages to you and your loved ones, debt payouts, and home modifications.
                            </p>
                        </div>

                        <div>
                            <h2 className="mb-10 font-bold text-[27px] text-[#18bfa5] ">Why choose us?</h2>
                            <div className="grid md:grid-cols-2 md:gap-7 gap-1  xl:px-5 xl:pr-10 mb-8 ">
                                <div className="order-1 md:order-1 mb-5 ">
                                    <img
                                        src="/img/retirement.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover  rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-2 md:order-2 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Comprehensive analysis</h2>
                                    <p className="text-white mx-auto text-justify">Our team of experienced financial planners can conduct a comprehensive analysis of your personal circumstances and insurance needs to determine the level of coverage required. We can advise you on the appropriate type and level of insurance coverage needed to protect your financial well-being and that of your loved ones.</p>
                                </div>
                                <div className="order-3 md:order-4 mb-5">
                                    <img
                                        src="/img/Advice.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-4 md:order-3 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Simplified process</h2>
                                    <p className="text-white mx-auto text-justify">Dealing with insurance can be complex and time-consuming. Our financial planning company can simplify the process for you by managing the application process on your behalf, liaising with insurers, and ensuring that your coverage is in place when you need it most.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-6 md:order-6 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center md:mb-5">Ongoing support</h2>
                                    <p className="text-white mx-auto text-justify">Our commitment to you doesn’t end once your insurance coverage is in place. We offer ongoing support and advice to ensure that your insurance remains appropriate and effective, and can provide assistance in the event of a claim.</p>
                                </div>
                                <div className="order-5 md:order-5 mb-5">
                                    <img
                                        src="/img/trusted.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="order-7 md:order-8 mb-5">
                                    <img
                                        src="/img/offices.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-8 md:order-7 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">We are Protecting Your wealth</h2>
                                    <p className="text-white mx-auto text-justify">Protecting wealth is just as important as creating wealth. We work with our clients to provide asset protection strategies and structures.</p>
                                </div> 
                            </div>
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
        </main>     
    )
}