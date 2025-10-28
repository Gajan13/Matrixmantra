"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"

export default function retirement_planner_melbourne() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "What things should I consider while planning retirement?",
        a: (
            <ul className="list-disc pl-6 space-y-2 text-[#18463f]">
                <li>Housing costs: rent/mortgage, heating, water, maintenance</li>
                <li>Day-to-day living: food, clothing, transportation</li>
                <li>Entertainment: restaurants, movies, plays</li>
                <li>Travel: flights, hotels, fuel if driving</li>
                <li>Medical cover and other unexpected costs</li>
                <li>Family support: any cash help you plan to provide</li>
                <li>Desired lifestyle in retirement</li>
            </ul>
        ),
        },
        {
        q: "How much super do I need to retire comfortably in Melbourne?",
        a: (
            <p>
                According to Association of Superannuation Funds of Australia (ASFA) retirement standards, which calculate how much money the average Australian would require to retire This standard assumes you retire at the age of 65, own your home (no mortgage), and are in good health.
            </p>
        ),
        },
        {
        q: "What is the retirement age in Australia?",
        a: <p>There is no law about retirement. You can retire whenever you want.</p>,
        },
        {
        q: "When should I retire?",
        a: (
            <p>
                It depends on your desired lifestyle and planned expenses throughout retirement and your current financial portfolio. If you have enough savings to oversee your retirement and you feel tired of working, you can always choose to retire.
            </p>
        ),
        },
        {
        q: "How much money do I need in retirement to maintain pre-retirement lifestyle in Melbourne?",
        a: (
            <p>
                According to money smart, the rule of thumb for estimating Australians with above-average incomes is to assume you'll need 67% (two-thirds) of your pre-retirement income to maintain the same standard of living.
            </p>
        ),
        },
    ];

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/Retirement-top-bg.webp')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">Retirement Planner Melbourne</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Retirement Planning</h2>
                            <p className="mb-10">
                                You might feel emotionally ready to retire but are you financially ready too?
                                <br />
                                Planning for your retirement should start many years ahead of actually retiring. Leaving it to a few years before you hope to retire can often be a rude shock to many who have to reduce their expectations of what retirement life might be.
                            </p>
                            <p className="mb-10">
                                Have you thought about how you will fund your retirement? Or how much do you need to o provide you with an income for the rest of your life to have a happy and fulfilling retirement? Am I on track for my retirement? How long is my money going to last?
                            </p>
                            <p className="mb-10">
                                When it comes to retirement planning, our expert retirement planners are here to help you answer these questions. A retirement plan can take away a lot of these uncertainties and ensure peace of mind and the ability to live happily in retirement.
                            </p>
                            <p className="mb-10">
                            Retirement provides an opportunity to do more of what you love. When it comes to retirement planning, you should consider how you want your life to be. Do you want to relocate to a new location? Going on vacation? Do you need a new car? Do you spend your evenings out? All of these things cost money, and deciding how you want to spend your time can help you figure out how much money you’ll need. This is especially true if you want to retire early.
                            </p>
                        </div>

                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">What are your options?</h2>
                            <p className="mb-5">
                            With more flexibility and freedom to generate your retirement income than ever before, having the right plan in place is critical. With so many options available to use your savings, it can be challenging to make a decision. Below we list the common retirement plan and strategies.
                            </p>
                            <ul className="mb-10">
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Pensions</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Superannuation</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Aged care</p>
                                </li>

                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Portfolio construction for income</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Estate planning</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Centrelink benefits</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5"> 
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Gifting of assets</p>
                                </li>
                            </ul>
                        </div>

                        <div className="text-justify mb-10">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Biggest Retirement Planning Mistakes – Don’t let this be you.</h2>
                            <p className="mb-10">
                            Working Long -People often become insecure about the money they need throughout retirement. This means some people continue working until old age or health prevents them. Don’t let this be you. We help you to retire on your own terms, or at least transition to retirement sooner.
                            </p>
                            <p className="mb-10">
                            Cash-out Investments at the wrong time – Through the Covid-19 epidemic, many people decided to sell their investments within retirement portfolios. If you do, you’ll miss the gains if the market turns around. This is not only for Covid-19 it is true for all market cycles.
                            </p>
                            <p className="mb-10">
                            Not getting advice – Financial planning advice is invaluable in the years leading up to retirement. Without assistance, how are you supposed to navigate the endless reams of superannuation and taxation legislation, learn about all of the strategies available to you, and create your own retirement plan? You can get the best possible advice from one of the leading retirement planners in Melbourne.
                            </p>
                        </div>
                        <div>
                            <h2 className="mb-10 font-bold text-[27px] text-[#18bfa5] ">Why choose us?</h2>
                            <div className="grid md:grid-cols-2 md:gap-7 gap-1  xl:px-5 xl:pr-10 mb-8 ">
                                <div className="bg-[#16332e] p-4 rounded-xl order-1 md:order-1 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">It’s all about you</h2>
                                    <p className="text-white mx-auto text-justify">We know retirement plans will vary for every individual. We will provide a retirement plan designed just for you, based on your need and lifestyle. You will always have an access to a dedicated financial advisor at all times. We will be happy to answer every single one of your questions. Our regular reviews and adjustments will ensure your retirement plan always reflects your current situation.</p>
                                </div>
                                <div className="order-2 md:order-2 mb-5 ">
                                    <img
                                        src="/img/plans.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover  rounded-xl"
                                    />
                                </div>
                                <div className="order-4 md:order-3 mb-5">
                                    <img
                                        src="/img/retirement.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-3 md:order-4 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">We are retirement specialist​</h2>
                                    <p className="text-white mx-auto text-justify">We are providing service for more than 30 years to people who are planning for retirement or already retired. We work along with our partner firm TASC Accountants & Business Advisors who are experts in tax and business advisory.; so, you know that you’re working with experts.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-5 md:order-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center md:mb-5">Clear and Transparent Advice</h2>
                                    <p className="text-white mx-auto text-justify">As holders of our own Australian Financial Services License we are not aligned or biased towards any product provider or driven by commissions. All our advise is written in a clear simple methodology and all fees and charges are transparently explained.  All our plans are written to fit with your personal goals and objectives.</p>
                                </div>
                                <div className="order-6 md:order-6 mb-5">
                                    <img
                                        src="/img/Advice.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="order-8 md:order-7 mb-5">
                                    <img
                                        src="/img/trusted.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-7 md:order-8 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">We are trusted</h2>
                                    <p className="text-white mx-auto text-justify">In an age when financial scams are a real threat to people’s livelihoods, you should always be on the lookout for financial advisers who has an Australian financial service license. Our Australian Financial Service License No: 478848.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-9 md:order-9 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Melbourne offices – National Services</h2>
                                    <p className="text-white mx-auto text-justify">We have three locations across Melbourne. You can meet our advisors in Melbourne, Dandenong, and Lilydale. We are willing to work with you via video or phone call, which means we have the ability to become your trusted partner regardless of your location.</p>
                                </div>
                                <div className="order-10 md:order-10 mb-5">
                                    <img
                                        src="/img/offices.webp"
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