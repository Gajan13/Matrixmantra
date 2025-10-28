"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"

export default function superannuation_advisor_melbourne() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "When can I withdraw superannuation?",
        a: (
            <p>
                You can withdraw your super: when you turn 65 (even if you haven't retired), when you reach preservation age and retire, or while working under the transition to retirement rules.
            </p>
        ),
        },
        {
        q: "How much is paid as superannuation?",
        a: (
            <p>
                You must pay at least 10.5% of an eligible employee's ordinary time earnings in superannuation. However, it is expected to gradually rise to 12% by 2025.
            </p>
        ),
        },
        {
        q: "What happens to superannuation when you leave your job?",
        a: <p>When an employee resigns, he has the option of transferring his salary to the new employer (provided both trusts are approved). If the new employer does not have a superannuation scheme, he can either withdraw the money from the account (which is taxed) or keep it in the fund until he reaches retirement age.</p>,
        },
        {
        q: "How is superannuation paid out?",
        a: (
            <p>
                You can select a lump sum, the entire balance of your superannuation is transferred to your bank account. If you choose an income stream, you will receive a set amount in your bank account every fortnight/month/year, while the remainder is invested in your super fund and earns investment returns
            </p>
        ),
        },
    ];

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/firstclient-top-bg.webp')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">Superannuation Advisor Melbourne</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Superannuation Advisor Melbourne</h2>
                            <p className="mb-10">
                                Did you know that your superannuation fund may be your second most valuable asset after your home when you retire? It may come as a surprise, but many of us are unsure of what we’re investing in, despite contributing almost 10% of our annual salary to our super funds.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Why you should consider superannuation?</h2>
                            <p className="mb-10">
                                Superannuation is a great way to save for retirement and generate an income. It can offer significant growth and tax benefits compared to other investment options. Depending on your age and circumstances, you may be able to withdraw your superannuation tax-free.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Superannuation Planning</h2>
                            <p className="mb-4">
                                There are two types of contributions you can make to your superannuation fund:
                            </p>
                            <ul className="list-disc space-y-4 pl-10 mb-10">
                                <li>Concessional contributions: These are contributions made by your employer that are tax-deductible. However, they are taxed at 15% when they are deposited into your superannuation fund. The maximum amount you can contribute each fiscal year is $27,500. This means that if you make the maximum contribution each year, your balance will increase by $23,375 after tax</li>
                                <li>Non-concessional contributions: These are contributions you make with after-tax money, and you can contribute up to $110,000 per fiscal year. Non-concessional contributions are tax-free and are classified as a tax-free component in your superannuation fund account. This means that when it comes time to distribute any remaining balance in your superannuation fund to your beneficiaries, your estate will not have to pay any tax on it.</li>
                            </ul>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">Superannuation Strategies</h2>
                            <p className="mb-4">
                                There are a number of smart, tax-effective strategies that may be applicable to your situation, such as:
                            </p>
                            <ul className="list-[square] pl-10 space-y-4 mb-10">
                                <li>Purchasing insurance through a superannuation fund</li>
                                <li>Choosing the best superannuation fund for your needs. This includes comparing industry, retail, super wraps, and self-managed super funds.</li>
                                <li>Consolidating their super funds into a single account</li>
                                <li>Choosing the best investment options to meet your retirement.</li>
                                <li>Making additional super contributions and reaping tax benefits</li>
                                <li>Increasing your contribution limits each fiscal year</li>
                            </ul>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">About Self-Managed Super Funds (SMSF)</h2>
                            <p className="mb-5">
                                A Self-Managed Super Fund <a href="/smsf-advisor-melbourne" className="text-blue-700">(SMSF)</a> gives you more control over your retirement savings. If you’re considering setting up an SMSF, it’s important to be aware that there are many factors to consider. Our advisors pay attention to the details and tailor our services to your specific needs and circumstances, rather than treating all situations the same.
                            </p>
                            <p className="mb-10">
                                Whether you want to start a self-managed super fund or need help managing one, our advisors can assist you. To learn more about SMSFs and get financial advice, please contact our qualified financial advisors.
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
                                    <p className="text-white mx-auto text-justify">Our company know superannuation plans will vary for every individual. So, we will provide a superannuation advice designed just for you, based on your need, income and saving. You will always have an access to a dedicated financial advisor at all times.  Further, we will be happy to answer every single one of your questions.</p>
                                </div>
                                <div className="order-3 md:order-4 mb-5">
                                    <img
                                        src="/img/Strategic.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-4 md:order-3 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Proper Compliance</h2>
                                    <p className="text-white mx-auto text-justify">we have an in-depth understanding of the legal and regulatory requirements that apply to superannuation. We can help you to stay compliant with tax and reporting obligations, and ensure that your superannuation is structured in a way that maximizes your retirement savings.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-6 md:order-6 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center md:mb-5">We are Superannuation specialist</h2>
                                    <p className="text-white mx-auto text-justify">We have been providing superannuation strategies for more than 30 years to people who are seeking advice. We work along with our partner firm <a href="https://tascs.com.au/" className="text-blue-700">TASC</a> Accountants & Business Advisors who are experts in tax and business advisory. so, you know that you’re working with experts.</p>
                                </div>
                                <div className="order-5 md:order-5 mb-5">
                                    <img
                                        src="/img/real-estate-consulting.jpg"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="order-7 md:order-8 mb-5">
                                    <img
                                        src="/img/trusted.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-8 md:order-7 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Financial Specialists in Superannuation</h2>
                                    <p className="text-white mx-auto text-justify">With our own Australian Financial Services License, we are not as restricted as most other financial advisors when it comes to providing appropriate property advice.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-10 md:order-10 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">We understand the various Australian market</h2>
                                    <p className="text-white mx-auto text-justify">Our company have access to trusted stock brokers, property advisors and investment advisors. Also we help clients who are located all over Melbourne as well as those who want to invest interstate. Further, we know the risks involved with investment and use this experience to help our clients avoid them.</p>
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