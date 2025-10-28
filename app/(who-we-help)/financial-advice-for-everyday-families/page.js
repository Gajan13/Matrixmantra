"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"
import TestimonialsSection from  "../../../components/Testimonials"

export default function financial_advice_for_everyday_families() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "How can I create a budget and stick to it?",
        a: (
            <p>
                Many families struggle with managing their finances and may be looking for guidance on how to create a budget that works for them. A financial advisor can help families develop a budget that takes into account their income, expenses, and financial goals.
            </p>
        ),
        },
        {
        q: "How can I save for my children's education?",
        a: (
            <p>
                Many families are concerned about saving for their children's education and may be wondering how to best plan for this expense. A financial advisor can help families understand their options for saving for education, such as through education savings accounts or investment portfolios.
            </p>
        ),
        },
        {
        q: "How can I save for retirement?",
        a: <p>Many families are concerned about saving for retirement and may be wondering how to best plan for this important goal. A financial advisor can help families understand their options for saving for retirement, such as through employer-sponsored retirement plans or individual retirement accounts.</p>,
        },
        {
        q: "How can I plan for unexpected expenses or financial shocks?",
        a: (
            <p>
                Many families are concerned about protecting themselves from unexpected expenses or financial shocks, such as the loss of a job or a major home repair. A financial advisor can help families understand their options for protecting themselves from these risks, such as through emergency savings or insurance.
            </p>
        ),
        },
    ];

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/financial_advice-top-bg.webp')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">Financial Advice For Everyday Families</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Financial advice for Everyday families</h2>
                            <p className="mb-4">
                                Life can often get in the way of even the best financial intentions, especially when they have children and family commitments. Whether you’re actively enjoying family day outs or simply managing your own jam-packed professional and social calendar, your financial world may frequently fall to the bottom of the priority list. But, have you ever stayed up late worrying about your family’s financial future? Maybe you’re constantly wondering if you’re paying off your mortgage correctly, or maybe you just want to start thinking about your children’s future needs.
                            </p>
                            <p className="mb-10">
                                Life can often get in the way of even the best financial intentions, especially when they have children and family commitments. Whether you’re actively enjoying family day outs or simply managing your own jam-packed professional and social calendar, your financial world may frequently fall to the bottom of the priority list. But, have you ever stayed up late worrying about your family’s financial future? Maybe you’re constantly wondering if you’re paying off your mortgage correctly, or maybe you just want to start thinking about your children’s future needs.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Financial challenges faced by Every day families</h2>
                            <p className="mb-4">
                                In our experience working with high-income earners, we’ve discovered the following other common financial issues:
                            </p>
                            <ul className="list-disc space-y-4 pl-10 mb-10">
                                <li>Lack of a clear understanding of their exact financial situation </li>
                                <li>They do not have enough time to effectively manage and grow their wealth.</li>
                                <li>Looking for a one-size-fits-all solution to their specific financial situation</li>
                                <li>Inadequate financial knowledge to make good financial decisions</li>
                                <li>Being unprepared for the hidden costs that their children may face as they grow older</li>
                                <li>Feeling overwhelmed by the prospect of their financial world and avoiding action as a result Not seeking assistance with addressing their financial challenges until it is too late</li>
                            </ul>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">How we help everyday families?</h2>
                            <p className="mb-4">
                                Our approach to financial planning ensures that our recommendations are always in your best interests. Everyone can benefit from our expert financial planning, regardless of the amount in their savings account or their background.
                            </p>
                            <p className="mb-4">
                                If you’d like to <a href="/service" className="text-blue-700">learn more</a> about how you can prepare financially for maternity or paternity leave, or if you’re looking for advice on what to do with your wealth before a wedding, meet with an advisor to discuss the value financial planning for families can add to your situation.
                            </p>
                            <p className="mb-4 font-bold">
                                Our financial advisors can assist you in the following ways:
                            </p>
                            <ul className="list-disc space-y-4 pl-10 mb-4">
                                <li>Gain a thorough understanding of your entire financial situation.</li>
                                <li>Determine the best method for paying off your mortgage and any other debts you may have.</li>
                                <li>Set specific goals for where you want to be in the future</li>
                                <li>Learn more about the costs you can expect as your children get older</li>
                                <li>Protect your family’s financial future, no matter what</li>
                                <li>Create a financial plan based on your definition of family, whatever that may be.</li>
                                <li>Create and grow your wealth in a way that is tailored to your specific <a href="https://tascs.com.au/family-business-solutions" className="text-blue-700">financial situation</a> and risk tolerance.</li>
                            </ul>
                            <p className="mb-4">
                                Wise financial advisors believes that everyday families need professional financial advice to grow their wealth. Financial planning is not just for those who already have significant amount of money. Financial planning isn’t about pointing out your flaws. Instead, it’s about assisting you in establishing clear financial goals and determining a practical path from where you are now to where you want to go. With our team of experts creating your ideal financial future and growing your wealth is simple.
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