"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"

export default function property_investment_advisor_melbourne() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "Is it worth investing in property in Melbourne?",
        a: (
            <p>
                Investing in properties can be an effective way to build wealth and secure your financial future if done correctly.
            </p>
        ),
        },
        {
        q: "What should I look for an investment property in Melbourne?",
        a: (
            <ul className="list-disc pl-6 space-y-2 text-[#18463f]">
                <li>Located in a thriving city</li>
                <li>Close to major infrastructure and the CBD</li>
                <li>Near natural amenities like a beach or parkland</li>
                <li>Type of property that has a history of growth</li>
            </ul>
        ),
        },
        {
        q: "What is the right time to buy a property?",
        a: <p>Hold off on purchasing property until the real estate market has completed its boom-and-bust cycle; there is no rush; Investing at a time when the market is flat or beginning to rise is a great way to make money.</p>,
        },
        {
        q: "Who can advise on property investment?",
        a: (
            <p>
                Property investment advice is a largely unregulated sector since you need to be careful when selecting an advisor.
            </p>
        ),
        },
    ];

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/property-top-bg.webp')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">Property Investment Advisor Melbourne</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Property Investment Advice</h2>
                            <p className="mb-10">
                                Are you an investor, a developer, a renovator, an upgrader, a downsizer, or a first-time home buyer? Every step of the property journey presents new challenges and opportunities for you to maximize your investment returns. Because real estate is such an expensive purchase, it is important that you get the right professional advice to help you minise your risks and maximise your returns with a strategy that works for you. Property investing is exciting and can be low risk and high risk, dependant on what you are doing. Therefore don’t listen to your mate next door, get expert advice from trusted sources.
                            </p>
                        </div>

                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Your Property Investment Strategy</h2>
                            <p className="mb-5">
                                When it comes to property investment, you need to understand not only the financial strategies involved, but also the property market that you want to buy into and a clear understanding of your current financial situation and what you want to do can be achieved. You should think about things like:
                            </p>
                            <ul className="mb-5">
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Loan repayments</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Tax savings</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Debt structures</p>
                                </li>

                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Lenders mortgage insurance</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Borrowing capacity</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>The risks involved</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5"> 
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>The end goal you have</p>
                                </li>
                            </ul>
                            <p className="mb-10">
                                Working Long -People often become insecure about the money they need throughout retirement. This means some people continue working until old age or health prevents them. Don’t let this be you. We help you to retire on your own terms, or at least transition to retirement sooner.
                            </p>
                        </div>

                        <div>
                            <h2 className="mb-10 font-bold text-[27px] text-[#18bfa5] ">Why choose us?</h2>
                            <div className="grid md:grid-cols-2 md:gap-7 gap-1  xl:px-5 xl:pr-10 mb-8 ">
                                <div className="order-1 md:order-1 mb-5 ">
                                    <img
                                        src="/img/Strategic.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover  rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-2 md:order-2 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Strategic planning</h2>
                                    <p className="text-white mx-auto text-justify">Property investment requires a long-term perspective and careful planning. Our team can help you to develop a strategic investment plan that takes into account factors such as market trends, risk management, and portfolio diversification.</p>
                                </div>
                                <div className="order-3 md:order-4 mb-5">
                                    <img
                                        src="/img/Advice.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-4 md:order-3 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Experience​</h2>
                                    <p className="text-white mx-auto text-justify">With over 30 years of experience in the industry, our company is well-equipped to provide you with expert advice and guidance for your property investment needs. We have a reputation for excellence and reliability, and are committed to continuously improving our services to better serve our clients.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-6 md:order-6 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center md:mb-5">We understand the various Australian Property Markets</h2>
                                    <p className="text-white mx-auto text-justify">We help clients who are located all over Australia as well as those who want to invest interstate. We know the risks involved with property investing and use this experience to help our clients avoid them. We can help clients with investing for both income and capital growth in property around Australia in active and passive property development and investment.</p>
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
                                        src="/img/finance.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-8 md:order-7 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Financial Specialists in Property</h2>
                                    <p className="text-white mx-auto text-justify">It is important to get the right finance structure and lowest rates and correct product when borrowing to purchase a property in SMSF.  Our specilists can work with your finance broker to achieve this.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-10 md:order-10 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">We are property investment specialist</h2>
                                    <p className="text-white mx-auto text-justify">We have been providing property investment strategies and advice for more than 30 years to people who are seeking property investment advice. We work along with our partner firm TASC Accountants & Business Advisors who are experts in tax and business advisory. so, you know that you’re working with experts.</p>
                                </div>
                                <div className="order-9 md:order-9 mb-5">
                                    <img
                                        src="/img/plans.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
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