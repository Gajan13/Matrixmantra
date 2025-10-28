"use client";

import { useState } from "react";

import ServicesSidebar from "../../../components/ServicesSidebar"

export default function smsf_advisor_melbourne() {
    const [openIndex, setOpenIndex] = useState(0);
    const faqs = [
        {
        q: "How much do I need to set up SMSF?",
        a: (
            <p>
                There are numerous costs associated with establishing and managing an SMSF, and SMSFs generally if you have a balance of more than $200,000, can be cost-effective when compared to a standard super fund. This also indicated by <a href="https://www.forbes.com/advisor/au/superannuation/self-managed-super-fund/" className="text-blue-700">Forbes advisor</a>.
            </p>
        ),
        },
        {
        q: "Do I need a financial advisor for my SMSF?",
        a: (
            <p>
                The ATO is in charge of all SMSFs. Because everyone's situation is unique, it's always a good idea to seek financial advice before making any decisions or investments. A licensed financial advisor can provide you with unbiased advice.
            </p>
        ),
        },
        {
        q: "Can I set up SMSF myself?",
        a: <p>Your SMSF must be properly set up in order to be eligible for tax concessions, It is better to consider hiring professionals to assist you in establishing an SMSF.</p>,
        },
        {
        q: "How much does an SMSF cost?",
        a: (
            <p>
                According to SMSF Association research, administration costs for an accumulation fund can range from $1514 to $3074 per year, and investment fees can range from 0.07% to 1.75% per year.
            </p>
        ),
        },
        {
        q: "How much can SMSFs borrow?",
        a: (
            <p>
                There is no official limit to how much SMSFs can borrow, but they can only do so in very specific circumstances and for very specific purposes. Seek advice on this matter.
            </p>
        ),
        },
    ];

    return (
        <main id="servicemain" className="site-main bg-[#fff7df]"> 
            <section
                className="relative bg-cover bg-center bg-no-repeat h-[410px] flex items-center justify-center"
                style={{ backgroundImage: "url('/img/SMSF-top-bg.webp')" }}
            >
                
                <div className="absolute inset-0 bg-[rgba(22,51,46,0.8)]"></div>
                <div className="relative z-10 text-center text-white">
                <h1 className="text-5xl font-bold font-questrial">SMSF Advisor Melbourne</h1>
                </div>
            </section>
            <section className="mx-auto font-questrial px-4">
                <div className=" mx-auto  py-20 xl:px-10  grid xl:[grid-template-columns:70%_30%]  ">
                    <div className="flex flex-col md:px-10">
                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">SMSF Advisor (Self Managed Superannuation Fund)</h2>
                            <p className="mb-10">
                                There is a lot of marketing and media coverage about Self-managed superannuation funds (SMSF) in the financial market due to their flexibility and tax-effective nature. You can set up a super fund that you have full control of. You can customize it for your personal retirement needs. As with anything that is customized, plenty of options and research are necessary. It takes a lot of time, and effort, and comes with a lot of responsibility. Our specialist SMSF advisors can help you with setup, and advise you on investment strategies and regular audits.
                            </p>
                        </div>

                        <div className="text-justify">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">What is a SMSF (Self Managed Superannuation Fund)?</h2>
                            <p className="mb-5">
                                SMSFs are private superannuation funds with a maximum of six members that you can set up by yourself. You will be in charge of managing the fund’s investments, which are subject to strict rules and regulations. According to SMSF statistics from the Australian Taxation Office (<a href="https://www.ato.gov.au/" className="text-blue-700">ATO</a>) for June 2022, there are 605,469 SMSFs in Australia managing $892 billion in assets. We recommend these to some individuals because of the following benefits.
                            </p>
                            <ul className="mb-10">
                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>One of the most cost-effective investments</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>They offer the most control to manage a variety of risks to your financial future</p>
                                </li>

                                <li className="flex gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>You can invest in many different investment classes that normal retail and industry funds can’t, including direct and business property</p>
                                </li>

                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Provides greater possibilities for estate planning than traditional industry and retail super funds</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Take advantage of imputation credits when investing in shares in a way more than retail and industry funds do.</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5">
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>You can borrow to invest through a Self Managed Super Fund</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5"> 
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Take advantage of imputation credits when investing in shares in a way more than retail and industry funds do.</p>
                                </li>
                                <li className="flex  gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                                        fill="#18bfa5" stroke="#18bfa5"> 
                                        <path d="M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" />
                                    </svg>
                                    <p>Don’t think an SMSF means you must do it all. We work with our clients on an ongoing way to ensure appropriate investments are made and compliance is ensured.</p>
                                </li>
                            </ul>
                        </div>

                        <div className="text-justify mb-10">
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">SMSF Setup</h2>
                            <p className="mb-4">
                                There is a lot that goes into setting up an SMSF – so much that the ATO has published a 30-page booklet on how to do it. Getting your SMSF set up correctly is critical to avoiding legal and administrative issues later on. Because your SMSF is your responsibility, it is critical that you understand its legalities as well as the investments you are making. Don’t stress out. Be sure to seek our professional team of SMSF advisors so that we can work with you to start your SMSF journey.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">SMSF Investment Strategy</h2>
                            <p className="mb-4">
                                One of the main benefits of managing your own super is that you get to build your own SMSF portfolio. You are also responsible for making a good decision for other members’ benefit if SMSF is shared. As your circumstances change, so should your SMSF investment strategy. By working with our trusted SMSF advisors, we will continually provide you with guidance as to where to best invest your money to maximize returns and minimise fees.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">SMSF Advise</h2>
                            <p className="mb-4">
                                If you have a SMSF, you are in charge and will be legally responsible for all decisions made by the fund, which is why it is crucial to seek professional advice when in doubt. That said using a trusted advisor will ensure you can take that risk and worry away. Whether you need frequent advice or one-time advice, our team of professionals is here to help you ensure your SMSF is in compliance with all applicable laws and legislation.
                            </p>
                            <h2 className="mb-4 font-bold text-[27px] text-[#18bfa5] ">SMSF Audit</h2>
                            <p className="mb-4">
                                An annual audit is mandatory for self-managed super fund (SMSF) trustees, and it must also be performed by an auditor who is registered with the Australian Securities and Investments Commission (<a href="https://www.asic.gov.au/" className="text-blue-700">ASIC</a>). This auditor must be independent, meaning that he or she has no financial interest in the SMSF and no personal or professional relationships with fund members or trustees. An SMSF auditor is in charge of analyzing a fund’s financial statements and determining compliance with superannuation legislation.
                            </p>
                        </div>
                        <div>
                            <h2 className="mb-10 font-bold text-[27px] text-[#18bfa5] ">Why choose us?</h2>
                            <div className="grid md:grid-cols-2 md:gap-7 gap-1  xl:px-5 xl:pr-10 mb-8 ">
                                <div className="bg-[#16332e] p-4 rounded-xl order-2 md:order-1  md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">It’s all about you</h2>
                                    <p className="text-white mx-auto text-justify">We know SMSF will vary for every individual. We will provide an SMSF investment strategy designed just for you, based on your need and lifestyle. You will always have an access to a dedicated financial advisor at all times. We will be happy to answer every single one of your questions. Our regular reviews and adjustments will ensure your retirement plan always reflects your current situation.</p>
                                </div>
                                <div className="order-1 md:order-2 mb-5">
                                    <img
                                        src="/img/Strategic.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover  rounded-xl"
                                    />
                                </div>
                                <div className="order-3 md:order-3 mb-5">
                                    <img
                                        src="/img/plans.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-4 md:order-4 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">We are SMSF specialists​</h2>
                                    <p className="text-white mx-auto text-justify">We have been providing SMSF Investment services for over 30 years. We work along with our partner firm <a href="https://tascs.com.au/" className="text-blue-700">TASC</a> Accountants & Business Advisors who are experts in tax and business advisory. so, you know that you’re working with experts.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-6 md:order-5 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center ">Transparent fees</h2>
                                    <p className="text-white mx-auto text-justify">We are committed to providing transparent and competitive fee structures for our insurance advice services, ensuring that you have a clear understanding of the costs involved and the value that you are receiving from our services.</p>
                                </div>
                                <div className="order-5 md:order-6 mb-5">
                                    <img
                                        src="/img/Advice.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="order-7 md:order-7 mb-5">
                                    <img
                                        src="/img/trusted.webp"
                                        alt="Advisory Services"
                                        className="w-full  object-cover h-full rounded-xl"
                                    />
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-8 md:order-8 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">We are trusted </h2>
                                    <p className="text-white mx-auto text-justify">In an age when financial scams are a real threat to people’s livelihoods, you should always be on the lookout for financial advisors who has an Australian financial service license. Our <a href="https://www.asic.gov.au/" className="text-blue-700">Australian Financial Service</a> License No: 478848.</p>
                                </div>
                                <div className="bg-[#16332e] p-4 rounded-xl order-10 md:order-9 md:mb-5">
                                    <h2 className="text-[20px] text-[#18bfa5] mb-5 text-center">Access to a range of investment options</h2>
                                    <p className="text-white mx-auto text-justify">As an independent financial advisers, we have access to a wide range of investment options, including direct property, listed shares, and alternative investments. This means we can offer you a choice of investment options and help you to select the most appropriate investments for your SMSF.</p>
                                </div>
                                <div className="order-9 md:order-10 mb-5">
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