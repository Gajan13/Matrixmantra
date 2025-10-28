"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"

export default function private_wealth_advisor_melbourne() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "What services do private Wealth Advisers provide?",
        a: (
            <p>
                They advise individuals on how to invest their portfolios and plan their finances to achieve their financial objectives, and they typically provide a variety of services, such as portfolio management, estate and retirement planning, and tax services.
            </p>
        ),
        },
        {
        q: "How will I get value from using a Private Wealth Adviser",
        a: <p>
                Wealth management is essential for not only protecting but also growing your assets, allowing you to meet current financial goals and possibly build wealth for your future generations. As long as you are getting value for money and making more money than you can do yourself then it makes sense to pay for the advice.
            </p>
        },
        {
        q: "How much does it cost to use the services of a Private Wealth Adviser",
        a: (
            <p>
                Its mostly depend on the scope of the service. Some advisors charge fixed fee and others charge in a percentage as commission.
            </p>
        ),
        },
    ];

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/PWM-top-bg.webp')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">Private Wealth Advisor Melbourne</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Wealth Creation Advisor</h2>
                            <p className="mb-4">
                                Income, savings, and investment management are critical components of long-term wealth creation. Whatever your age, a well-planned investment strategy can help you achieve the most comfortable and secure financial future possible, regardless of what life throws at you.
                            </p>
                            <p className="mb-4">
                                Our strategy advice will be determined by your current situation, goals, and timeline. We tailor strategies specifically to your circumstances and goals. Investing has risks and we take this into consideration for you .
                            </p>
                            <p className="mb-4">
                                <samp className="font-bold">Property investment — </samp> Investing in real estate is a popular way to build wealth. Rising market values, rental income, and tax advantages from gearing are all ways to move in this direction. Our <a href="/property-investment-advisor-melbourne" className="text-blue-700">property advisers</a> will help you with knowledge and experience to give you the best advice possible to make money by investing in property
                            </p>
                            <p className="mb-4">
                                <samp className="font-bold">Stock Market — </samp> The <a href="https://moneysmart.gov.au/shares" className="text-blue-700">stock market</a> investments need to be monitored closely. Stocks, shares, and bonds are just a few of the investment options available, and diversification always helps to minimize the risk. They are volatile investments that can be impacted by both micro and macro events.
                            </p>
                            <p className="mb-4">
                                <samp className="font-bold">Superannuation — </samp> Superannuation is a tax-effective way for building wealth in the longer term. To increase your chances of financial success, it is critical to have the right asset allocation within your superannuation fund.
                            </p>
                            <p className="mb-4">
                                <samp className="font-bold">Alternative Investments — </samp> We have access to other investments that are unique and provide extra choices to our clients that are not normally available to the general public.
                            </p>
                            <p className="mb-4">
                                <samp className="font-bold">Investing for Income or Capital growth — </samp> We have options to help you increase your income levels through investment income and/or focus on long term capital growth.
                            </p>
                            <p className="mb-4">
                                <samp className="font-bold">Salary Packaging — </samp> Salary packaging is a clever way to restructure your income, allowing you to purchase items with your pre-tax salary. Having money deducted for a major purchase or savings plan before paying taxes means that you only pay income tax on the remainder.
                            </p>
                            <p className="mb-4">
                                <samp className="font-bold">Debt Efficiency — </samp> Making your debt work for you is an important part of building your wealth for future. You need to be careful about the lending terms otherwise it will lead to big troubles.
                            </p>
                            <p className="mb-4">
                                <samp className="font-bold">Finance management — </samp> We work with trusted finance brokers to help our clients manage their debt structures and rates.
                            </p>
                            <p className="mb-4">
                                <samp className="font-bold">Cashflow management — </samp> Understanding where your money is spent is important in life and for investing. We can help you with budgets and cash flow management personally and in business.
                            </p>
                        </div>

                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Wealth Management Advisor</h2>
                            <p className="mb-10">
                                We know a wealth creation plan will vary for every individual, couple, family group or business. We will provide a plan designed just for you, based on your needs, and lifestyle. You will have access to a dedicated adviser who can be contacted for all your questions and discuss any ideas or thoughts you may have.  Our regular reviews will ensure remains on the right path.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Wealth Protection Advisor</h2>
                            <p className="mb-10">
                                It takes time to build wealth. You’ve definitely worked hard for what you have built, and it’s crucial to protect your assets now and in the future for your loved ones. That is why purchasing wealth protection insurance is so important. We can ensure that you and your family have the peace of mind and protection that you deserve by putting the right products in place.
                            </p>
                        </div>

                        <div>
                            <h2 className="mb-10 font-bold text-[27px] text-[#18bfa5] ">Why choose us?</h2>
                            <div className="grid md:grid-cols-2 md:gap-7 gap-1  xl:px-5 xl:pr-10 mb-8 ">
                                <div className="order-1 md:order-1 mb-5 ">
                                    <img
                                        src="/img/Independent-Business-Owner.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover  rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-2 md:order-2 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">It’s all about you</h2>
                                    <p className="text-white mx-auto text-justify">We know wealth creation plan will vary for every individual. We will provide a plan designed just for you, based on your need and lifestyle. You will always have an access to a dedicated financial advisor at all times.  We will be happy to answer every single one of your questions. Our regular reviews and adjustments will ensure your plan always on the right path.</p>
                                </div>
                                <div className="order-3 md:order-4 mb-5">
                                    <img
                                        src="/img/Advice.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-4 md:order-3 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Experience and knowledge​</h2>
                                    <p className="text-white mx-auto text-justify">With over 30 years of experience building wealth for our clients, we love to share this knowledge with all our clients Property developments, direct property investments, shares, income investments, are just some of the options we have used for our clients over the years to create wealth for them.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-6 md:order-6 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center md:mb-5">Clear and Transparent Advice</h2>
                                    <p className="text-white mx-auto text-justify">As holders of our own Australian Financial Services License we are not aligned or biased towards any product provider or driven by commissions. All our advise is written in a clear simple methodology and all fees and charges are transparently explained.  All our plans are written to fit with your personal goals and objectives.</p>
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
                                        src="/img/Social-Security.webp"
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