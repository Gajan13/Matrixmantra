"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"
import TestimonialsSection from  "../../../components/Testimonials"

export default function financial_advice_for_seniors() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "What are my options for generating income during retirement?",
        a: (
            <p>
                There are a number of options for generating income during retirement, including Social Security benefits, pension payments, investment income, and part-time work. You may want to consider a combination of these sources to create a stable and reliable stream of income.
            </p>
        ),
        },
        {
        q: "How can I protect my assets from unexpected expenses or financial shocks?",
        a: (
            <p>
                One way to protect your assets from unexpected expenses is to have an emergency fund set aside for unexpected costs. You may also want to consider purchasing insurance to protect against certain financial risks, such as long-term care costs or the loss of a spouse's income.
            </p>
        ),
        },
        {
        q: "What are the best investments for someone my age?",
        a: (
            <p>
                The best investments for someone your age will depend on a variety of factors, including your risk tolerance, financial goals, and investment horizon. You may want to consider a mix of investments, including stocks, bonds, and cash, to create a diversified portfolio.
            </p>
        ),
        },
    ];

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/Social-Security.webp')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">Financial Advice For Seniors</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Financial Advice For Seniors</h2>
                            <p className="mb-10">
                                As a member of the generation 55 and older, you may feel as if you are constantly juggling your own financial needs as well as those of your parents and children. In this situation, it’s easy to put your own needs, both now and in the future, on the back burner as you try to help your loved ones. While it’s easy to overlook minor details, they can quickly add up to a major financial headache down the road.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Why financial advice important for seniors?</h2>
                            <p className="mb-10">
                                In our experience assisting people like you, those over the age of 55 frequently face the following financial challenges:
                            </p>
                            <ul className="mb-6">
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Using their retirement funds to support elderly parents or struggling children</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>They have not budgeted for any potential future healthcare costs.</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>They don't know how much money they'll need to live their desired retirement lifestyle.</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Without looking at the numbers, they believe they have it figured out.</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Investing in only one type of investment, making them vulnerable to market crashes</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Working longer than expected to save for a longer retirement</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>They are reliant on their partner's retirement plan to secure their financial future.</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Feeling overwhelmed by the amount of planning required and failing to act as a result</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Planning for their current lifestyle rather than the one they hope to have in retirement</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Relying solely on Centrelink for retirement funding</p>
                                </li>
                            </ul>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">How We Can Help Seniors?</h2>
                            <p className="mb-10">
                                Our approach to financial planning takes into account every aspect of your financial life, which means that every recommendation and piece of advice you receive is tailored specifically to your financial situation and goals. Our dedicated team of <a href="/about" className="text-blue-700">financial advisors</a> can assist you in the following ways:
                            </p>
                            <ul className="mb-6">
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Depending on your risk tolerance, diversify your investment portfolio.</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Make certain that you and your loved ones are always safe.</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Learn more about the costs you can expect as you age.</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Create and carry out a plan to assist you in repaying any outstanding debts.</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Create a retirement plan that ensures you will be able to live the lifestyle you desire.</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Transition successfully to retirement without the stress of money worries</p>
                                </li>
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Determine how much income you'll require as you age to support the retirement you desire.</p>
                                </li>
                            </ul>
                            <p className="mb-10">
                                For us, financial advice is more than just pointing you in the right direction. It is instead about providing you with expert <a href="https://tascs.com.au/financial/importance-of-a-financial-advisor" className="text-blue-700">financial advice</a> whenever and wherever you require it.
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